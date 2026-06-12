# ⚡ HandsMen Threads CRM & SkillWallet Integration

This repository showcases the **Salesforce Developer** components and triggers architected for **HandsMen Threads** CRM system, integrating decentralized identity checks with **SkillWallet** verification protocols.

This code demonstrates the implementation of custom Lightning Web Components, Apex Controllers, and workflow automation triggers.

---

## 🌟 Component Features

1. **`HandsMenThreadsController` (Apex Class)**:
   * Provides secure backend SOQL methods utilizing standard query filters with `WITH SECURITY_ENFORCED` bounds.
   * Handles server-side validation checks matching incoming decentralized identity tokens (SkillWallet).
2. **`HandsMenThreadsTrigger` (Apex Trigger)**:
   * Automatic validation hook processing incoming CRM Opportunities.
   * Intercepts record operations to flag VIP accounts and requests decentralized verification pipelines.
3. **`threadsSkillWallet` (Lightning Web Component)**:
   * A clean UI console matching Salesforce Lightning design tokens.
   * Captures DID token credentials on record panels and calls server Apex endpoints asynchronously.

---

## 📂 Codebase Structure

```
salesforce-crm-lwc/
├── force-app/main/default/
│   ├── classes/
│   │   └── HandsMenThreadsController.cls     # Apex Controller Class
│   ├── triggers/
│   │   └── HandsMenThreadsTrigger.trigger    # Opportunity CRM Trigger
│   └── lwc/
│       └── threadsSkillWallet/
│           ├── threadsSkillWallet.html       # LWC Interface Template
│           ├── threadsSkillWallet.js         # LWC UI Controller logic
│           └── threadsSkillWallet.js-meta.xml# LWC Layout Configuration metadata
└── README.md
```

---

## 🚀 Deployment to Salesforce Scratch Org

To spin up and test these components locally using the **Salesforce DX CLI**:

1. **Authorize your Dev Hub**:
   ```bash
   sf org login web -d
   ```

2. **Create a Scratch Org**:
   ```bash
   sf org create scratch -f config/project-scratch-def.json -a threads-scratch
   ```

3. **Deploy source code**:
   ```bash
   sf project deploy start
   ```

4. **Open Scratch Org Console**:
   ```bash
   sf org open
   ```
