// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateProtectionPolicyShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the associated resource categories.
   */
  boundResourceCategoryIdsShrink?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can generate the value from your client and ensure that the value is unique across different requests. The client token can contain only ASCII characters. Note: If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request may be different.
   * 
   * @example
   * a1b2c3d4-****-****-****-a1b2c3d4f5e6
   */
  clientToken?: string;
  /**
   * @remarks
   * The name of the protection policy.
   * 
   * @example
   * My***Policy
   */
  protectionPolicyName?: string;
  /**
   * @remarks
   * The enabled sub-protection policies.
   */
  subProtectionPoliciesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      boundResourceCategoryIdsShrink: 'BoundResourceCategoryIds',
      clientToken: 'ClientToken',
      protectionPolicyName: 'ProtectionPolicyName',
      subProtectionPoliciesShrink: 'SubProtectionPolicies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boundResourceCategoryIdsShrink: 'string',
      clientToken: 'string',
      protectionPolicyName: 'string',
      subProtectionPoliciesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

