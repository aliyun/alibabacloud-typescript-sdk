// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DraftValidateParams extends $dara.Model {
  /**
   * @remarks
   * The ID of the job draft to be validated.
   * 
   * @example
   * c84d73be-40ad-4627-8bdd-fa1eba51b234
   */
  deploymentDraftId?: string;
  /**
   * @remarks
   * The name of the deployment target used for validation.
   * 
   * @example
   * test-dt
   */
  deploymentTargetName?: string;
  static names(): { [key: string]: string } {
    return {
      deploymentDraftId: 'deploymentDraftId',
      deploymentTargetName: 'deploymentTargetName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentDraftId: 'string',
      deploymentTargetName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

