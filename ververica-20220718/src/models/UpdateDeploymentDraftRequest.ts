// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DeploymentDraft } from "./DeploymentDraft";


export class UpdateDeploymentDraftRequest extends $dara.Model {
  /**
   * @remarks
   * The information used to update the job draft.
   * 
   * This parameter is required.
   */
  body?: DeploymentDraft;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: DeploymentDraft,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

