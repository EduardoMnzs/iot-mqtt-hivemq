#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <ESP32Servo.h>

const char* ssid = "Wokwi-GUEST";
const char* password = "";
const char* mqtt_server = "58c3c5e2eaea49988c82627abe7fa327.s1.eu.hivemq.cloud";
const int mqtt_port = 8883;
const char* mqtt_user = "Aluno";
const char* mqtt_pass = "Aluno123";

const int ledPin = 2; 
const int servoPin = 18;
Servo meuServo;

WiFiClientSecure espClient;
PubSubClient client(espClient);

void setup_wifi() {
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) { delay(500); }
}

void callback(char* topic, byte* payload, unsigned int length) {
  String msg;
  for (int i = 0; i < length; i++) { msg += (char)payload[i]; }
  
  String topico = String(topic);

  if (topico == "casa/interruptor") {
    if (msg == "on") {
      digitalWrite(ledPin, HIGH);
      Serial.println("Comando Recebido: LED LIGADO");
    } else if (msg == "off") {
      digitalWrite(ledPin, LOW);
      Serial.println("Comando Recebido: LED DESLIGADO");
    }
  }

  if (topico == "casa/temperatura") {
    int index = msg.indexOf("\"temp\":");
    if (index != -1) {
      String tempStr = msg.substring(index + 7, msg.indexOf(",", index));
      float temp = tempStr.toFloat();

      if (temp > 35.0) {
        meuServo.write(180);
        Serial.println("Temp > 35! Abrindo Atuador (180 graus)");
      } else {
        meuServo.write(0);
        Serial.println("Temp OK. Fechando Atuador (0 graus)");
      }
    }
  }
}

void reconnect() {
  while (!client.connected()) {
    if (client.connect("ESP32_Atuador_2026", mqtt_user, mqtt_pass)) {
      client.subscribe("casa/interruptor"); 
      client.subscribe("casa/temperatura"); 
      Serial.println("Atuador Pronto e Escutando...");
    } else {
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
  meuServo.attach(servoPin);
  
  setup_wifi();
  espClient.setInsecure();
  client.setServer(mqtt_server, mqtt_port);
  client.setCallback(callback);
}

void loop() {
  if (!client.connected()) reconnect();
  client.loop();
}