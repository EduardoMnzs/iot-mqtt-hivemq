# Projeto de Sistemas Embarcados e IoT

![Dashboard de Controle](docs/dashboard.gif)

## Sobre o Projeto
Este projeto tem como foco o desenvolvimento de um ecossistema completo de IoT (Internet das Coisas). Ele demonstra a integração entre hardware físico e interfaces digitais, permitindo o monitoramento de sensores e o controle de dispositivos através de uma rede utilizando o protocolo MQTT.

---

## Arquitetura do Sistema

O projeto é segmentado em duas camadas principais:

### 1. Dispositivos (IoT & Código Embarcado)
A inteligência na borda do sistema é geralmente controlada por um microcontrolador (como o ESP32).

![Esquema IoT](docs/IOT.png)

A parte embarcada é encarregada de interações no mundo físico:
- **Simulador Wokwi:** O desenvolvimento, a montagem e os testes do circuito IoT foram totalmente realizados e validados na plataforma de simulação **Wokwi**, permitindo prototipação ágil.
- **Leitura de Sensores:** Coleta contínua de variáveis como Temperatura e Umidade.
- **Atuadores:** Controle de relés para ligar ou desligar luzes, motores, entre outros.
- **Comunicação MQTT (HiveMQ):** O mensageamento entre o sistema embarcado e a interface web é orquestrado pelo **broker público HiveMQ**. Os dispositivos publicam telemetria (ex: tópicos como `casa/temperatura` contendo um JSON com a temperatura, umidade e ID do dispositivo) e assinam tópicos de comando (ex: `casa/interruptor` para ler comandos de `on` ou `off`).

### 2. Interface Gráfica (Dashboard Frontend)
Foi desenvolvida uma interface rica e responsiva para o controle e a visualização dos dados da casa inteligente.

Principais características:
- **Estética Premium ("Glassmorphism"):** Utiliza fundos escurecidos, transparências com desfoque e cores de destaque vibrantes que modernizam a experiência do usuário. 
- **Tecnologias Nativas:** Construído com **HTML**, **CSS** e **JavaScript** puros (Vanilla), garantindo máxima performance sem dependências externas pesadas.
- **Live Data Feed:** Um painel inferior exibe os últimos logs e pacotes recebidos pela rede MQTT. Os pacotes JSON são devidamente formatados e fáceis de visualizar.
- **Widgets Dinâmicos:** 
    - **Temperatura:** O card muda visualmente dependendo do nível de calor, apresentando cores quentes para calor intenso e cores frias em cenários negativos.
    - **Interruptor:** Visualmente intuitivo, simulando um "switch" físico que emite feedback interativo na tela.

---

## Como Executar

### Front-end (Dashboard)
1. Acesse a pasta `frontend/`.
2. Dê um duplo clique para abrir o arquivo `index.html` em qualquer navegador web moderno para uso da interface de simulação conectada aos dados.

### Back-end (Dispositivo Embarcado)
1. Conecte sua placa (ESP32 / NodeMCU) via USB.
2. Abra a pasta `backend/` pelo Arduino IDE (ou PlatformIO).
3. Verifique as credenciais da rede WiFi e as configurações de conexão ao broker MQTT diretamente no código.
4. Faça a compilação e o upload (flash) para o microcontrolador.

---

**Disciplina:** Sistemas Embarcados e IoT - Universidade de Marília (Unimar)
**Autor:** Eduardo Menezes e Gustavo Gasperetti
**Tecnologias Envolvidas:** C/C++ (Embarcados), Protocolo MQTT, HTML5, CSS3, JavaScript.