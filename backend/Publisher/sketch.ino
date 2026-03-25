  #include <WiFi.h>
  #include <WiFiClientSecure.h>
  #include <PubSubClient.h>
  #include "DHT.h"

  const char* ssid = "Wokwi-GUEST";
  const char* password = "";
  const char* mqtt_server = "58c3c5e2eaea49988c82627abe7fa327.s1.eu.hivemq.cloud";
  const int mqtt_port = 8883;
  const char* mqtt_user = "Aluno";
  const char* mqtt_pass = "Aluno123";

  #define DHTPIN 15 
  #define DHTTYPE DHT22
  DHT dht(DHTPIN, DHTTYPE);

  const int switchPin = 34;
  int lastSwitchState = -1;

  WiFiClientSecure espClient;
  PubSubClient client(espClient);
  unsigned long lastMsg = 0;

  void setup_wifi() {
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) { delay(500); }
    Serial.println("WiFi Conectado!");
  }

  void reconnect() {
    while (!client.connected()) {
      if (client.connect("ESP32_Sensor_2026", mqtt_user, mqtt_pass)) {
        Serial.println("MQTT Conectado!");
      } else {
        delay(5000);
      }
    }
  }

  void setup() {
    Serial.begin(115200);
    dht.begin();
    pinMode(switchPin, INPUT);
    setup_wifi();
    espClient.setInsecure();
    client.setServer(mqtt_server, mqtt_port);
  }

  void loop() {
    if (!client.connected()) reconnect();
    client.loop();

    int currentSwitchState = digitalRead(switchPin);
    
    if (currentSwitchState != lastSwitchState) {
      lastSwitchState = currentSwitchState;
      
      if (currentSwitchState == HIGH) {
        client.publish("casa/interruptor", "on");
        Serial.println("Botão movido -> Publicou: ON");
      } else {
        client.publish("casa/interruptor", "off");
        Serial.println("Botão movido -> Publicou: OFF");
      }
      delay(50);
    }

    unsigned long now = millis();
    if (now - lastMsg > 5000) {
      lastMsg = now;
      float t = dht.readTemperature();
      float h = dht.readHumidity();

      if (!isnan(t) && !isnan(h)) {
        String payload = "{\"temp\": " + String(t) + ", \"umi\": " + String(h) + ", \"device\": \"esp32_001\"}";
        client.publish("casa/temperatura", payload.c_str());
      }
    }
  }