// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FindCustomAgentImagePreparationRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token passed as a query parameter. This parameter is required when explicitly submitting a customImage or container.type=custom, and is optional for ACR image and code package submissions. The length is 1 to 128 characters. Letters, digits, periods, underscores, colons, and hyphens are allowed. Reuse the same token for retries of the same submission. Using the same token for different parameters will be rejected.
   * 
   * This parameter is required.
   * 
   * @example
   * image-update-20261022-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

