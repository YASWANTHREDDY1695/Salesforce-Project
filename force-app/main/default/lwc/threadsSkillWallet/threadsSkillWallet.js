import { LightningElement, track, api } from 'lwc';
import verifyIdentityAccess from '@salesforce/apex/HandsMenThreadsController.verifyIdentityAccess';

export default class ThreadsSkillWallet extends LightningElement {
    @api recordId; // Opportunity/Account context record ID
    @track walletToken = '';
    @track isVerified = false;

    handleTokenChange(event) {
        this.walletToken = event.target.value;
    }

    handleVerification() {
        if (!this.walletToken) {
            return;
        }

        // Call server-side Apex controller logic
        verifyIdentityAccess({ userId: this.recordId, walletToken: this.walletToken })
            .then(result => {
                this.isVerified = result;
                if (result) {
                    console.log('SkillWallet Authentication succeeded.');
                } else {
                    console.error('Authentication check failed. Invalid token prefix.');
                }
            })
            .catch(error => {
                console.error('Verification error: ', error.body.message);
            });
    }
}
