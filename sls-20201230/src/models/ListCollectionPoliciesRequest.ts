// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCollectionPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The destination project for centralized delivery. If you specify this parameter, you can perform a reverse query to find how many rules are configured with centralized delivery to the specified centralProject.
   * 
   * @example
   * your-central-project1
   */
  centralProject?: string;
  /**
   * @remarks
   * The log type code.
   * 
   * @example
   * access_log
   */
  dataCode?: string;
  /**
   * @remarks
   * The instance ID. If you specify an instance ID, you can perform a reverse query to find the rules that match the instance. This parameter must be used together with productCode and dataCode.
   * 
   * @example
   * your-test-bucket1
   */
  instanceId?: string;
  /**
   * @remarks
   * The start row of the query. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The rule name.
   * 
   * @example
   * your_log_policy
   */
  policyName?: string;
  /**
   * @remarks
   * The product code.
   * 
   * @example
   * oss
   */
  productCode?: string;
  /**
   * @remarks
   * The number of entries per page in a paged query. Default value: 50. Maximum value: 100.
   * 
   * @example
   * 50
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      centralProject: 'centralProject',
      dataCode: 'dataCode',
      instanceId: 'instanceId',
      offset: 'offset',
      policyName: 'policyName',
      productCode: 'productCode',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      centralProject: 'string',
      dataCode: 'string',
      instanceId: 'string',
      offset: 'number',
      policyName: 'string',
      productCode: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

