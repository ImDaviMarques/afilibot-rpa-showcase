<div align="center">

# 🤖 AfiliBot — Hybrid SaaS Dashboard & Desktop RPA Agent

**Cloud Licensing Control Plane + Local Cross-Platform Browser Automation Agent**  
*Painel SaaS de Licenciamento na Nuvem + Agente Desktop Local de Automação (RPA)*

<p>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Node.js_%26_Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
</p>

> 🔒 **Architecture & Case Study Showcase** — Commercial source code is maintained in a private repository.  
> *Repositório de Vitrine & Arquitetura — O código-fonte comercial é mantido em repositório privado.*

</div>

---

## 🇺🇸 Overview & Key Features | 🇧🇷 Visão Geral & Funcionalidades

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🇺🇸 English</h3>
      <p><strong>AfiliBot</strong> combines a cloud SaaS web dashboard with a lightweight, locally executed desktop RPA binary for Windows and macOS — keeping user sessions 100% on their own machine without third-party session hosting.</p>
      <ul>
        <li><strong>Cloud Control Panel (Next.js):</strong> Manage campaigns, compose broadcast updates, monitor agent status, and validate active user licenses.</li>
        <li><strong>Zero-Credential Local RPA Agent:</strong> Packaged desktop executable (<code>.exe</code> / macOS) running a local Express bridge that automates the user's own authenticated browser session.</li>
        <li><strong>Sequential Dispatch Queue:</strong> Thread-safe FIFO publishing queue preventing tab collisions and ensuring reliable delivery to broadcast channels.</li>
        <li><strong>Cross-Platform Desktop Packaging:</strong> Automated build &amp; signing pipeline generating standalone Windows and macOS distributions.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🇧🇷 Português</h3>
      <p>O <strong>AfiliBot</strong> une um painel SaaS na nuvem a um executável desktop de RPA local para Windows e macOS — mantendo a sessão do navegador 100% na máquina do próprio usuário, sem armazenar credenciais externas.</p>
      <ul>
        <li><strong>Painel Web SaaS (Next.js):</strong> Criação de publicações, controle de assinaturas/licenças e monitoramento em tempo real do agente local.</li>
        <li><strong>Agente RPA 100% Local:</strong> Aplicativo desktop (<code>.exe</code> e macOS) com API local Express que automatiza publicações em canais usando o próprio Chrome autenticado do usuário.</li>
        <li><strong>Fila Sequencial Inteligente:</strong> Processamento FIFO um a um para evitar conflitos de concorrência na aba de automação.</li>
        <li><strong>Distribuição Desktop:</strong> Pipeline de empacotamento e assinatura para Windows e macOS (Intel &amp; Apple Silicon).</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ System Architecture • Arquitetura do Sistema

```mermaid
flowchart LR
    subgraph Cloud["Cloud SaaS Plane"]
        WEB["Next.js Web Dashboard"]
        FB["Firebase Auth & Licensing"]
    end

    subgraph Desktop["User Machine (100% Local Execution)"]
        API["Local Express Agent\n(Port 3001 + FIFO Queue)"]
        CHR["Local Chrome Automation\n(Broadcast Channel Publisher)"]
    end

    WEB <--> FB
    WEB -- "Dispatch Payload" --> API
    API -- "Sequential RPA Actions" --> CHR
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **SaaS Web Panel** | Next.js, TypeScript, Firebase App Hosting, Authentication & License Management |
| **Local RPA Engine** | Node.js, TypeScript, Express Local Bridge, Browser UI Automation, Sequential Job Queue |
| **Desktop Packaging** | Cross-platform binaries for Windows (`.exe`) and macOS (`arm64` / `x64`) |

---

<div align="center">
  <sub>Developed by <a href="https://github.com/ImDaviMarques">Davi Marques</a></sub>
</div>
