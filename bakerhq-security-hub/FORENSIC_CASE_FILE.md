# Forensic Investigation Case File
## Case ID: BAKERHQ-2025-001
## Date: October 13, 2025
## Incident: Lillian Buttry Gmail Account Compromise

### OBJECTIVE: Find verifiable facts connecting Root Agency certificate to cyberstalking attack

## VERIFIED FACTS (No Assumptions)

### 1. ROOT AGENCY CERTIFICATE TECHNICAL FACTS
- **Certificate Name**: CN=Root Agency  
- **Serial Number**: 06376c00aa00648a11cfb8d4aa5c35f4
- **Thumbprint**: FEE449EE0E3965A5246F000E87FDE2A065FD89D4
- **Algorithm**: md5RSA (deprecated since 2004)
- **Key Length**: 512 bits RSA (considered weak)
- **Validity Period**: May 28, 1996 5:02 PM to December 31, 2039 6:59 PM
- **Self-Signed**: Issuer = Subject (same entity)
- **Installation**: Present in both CurrentUser and LocalMachine certificate stores
- **Hidden Content**: "For Testing Purposes Only Sample Software Publishing Credentials Agency"

### 2. ATTACK TIMELINE FACTS
- **Gmail Compromise Period**: July 12, 2025 - October 12, 2025 (92 days documented)
- **Victim**: Lillian Buttry (lillianbuttry77@gmail.com)
- **Stolen Data**: 2,205 emails quarantined
- **Attack Method**: Unknown authentication bypass mechanism
- **Discovery Date**: October 12, 2025

### 3. SYSTEM EVIDENCE FACTS
- **Emergency Response**: Executed October 12, 2025 at 21:23 GMT-4
- **Network Adapters**: Disabled during incident response
- **Google Drive Process**: Terminated during response
- **Hacker IPs Blocked**: 192.168.1.101, 192.168.1.153, 192.168.1.154
- **Fake Contact Identities**: 150+ created in address book poisoning

## QUESTIONS REQUIRING INVESTIGATION

### A. Certificate Origin Investigation Needed:
1. **When was Root Agency certificate actually installed on system?**
2. **What software was used to create this certificate?**
3. **Are there system logs showing certificate installation events?**
4. **Does certificate contain any identifying metadata about creator?**

### B. Timeline Correlation Investigation Needed:
1. **Does certificate usage correlate with attack events?**
2. **Are there authentication logs showing certificate-based access attempts?**
3. **Can we trace certificate use to specific Gmail breach events?**

### C. Attribution Investigation Needed:
1. **What evidence directly links certificate to Alex Sullivan?**
2. **Are there digital fingerprints in certificate creation process?**
3. **Can we establish physical access timeline for certificate installation?**

## INVESTIGATION STATUS: GATHERING HARD EVIDENCE

### Next Steps:
1. Search Windows event logs for certificate installation events
2. Analyze certificate creation tools and software history  
3. Examine authentication logs for certificate usage patterns
4. Cross-reference timeline with documented system access periods

**CRITICAL**: Separate provable facts from circumstantial evidence for legal proceedings.