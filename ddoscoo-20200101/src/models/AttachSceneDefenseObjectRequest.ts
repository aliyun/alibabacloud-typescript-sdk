// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AttachSceneDefenseObjectRequest extends $dara.Model {
  /**
   * @remarks
   * The object type. Set the value to **Domain**, which indicates a domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * Domain
   */
  objectType?: string;
  /**
   * @remarks
   * The protected objects to add. Separate multiple objects with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyun.com
   */
  objects?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * > You can call [DescribeSceneDefensePolicies](https://help.aliyun.com/document_detail/159382.html) to query all policy IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 321a-fd31-df51-****
   */
  policyId?: string;
  static names(): { [key: string]: string } {
    return {
      objectType: 'ObjectType',
      objects: 'Objects',
      policyId: 'PolicyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectType: 'string',
      objects: 'string',
      policyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

