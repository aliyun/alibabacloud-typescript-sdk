// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSceneDefensePoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The effective status of the policy that you want to query. Valid values:
   * - **0**: Disabled.
   * - **1**: Pending to take effect.
   * - **2**: In effect.
   * - **3**: Expired.
   * 
   * @example
   * 1
   */
  status?: string;
  /**
   * @remarks
   * The template type used by the policy that you want to query. Valid values:
   * - **promotion**: Important Activity template.
   * - **bypass**: Full forwarding template.
   * 
   * @example
   * promotion
   */
  template?: string;
  static names(): { [key: string]: string } {
    return {
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceGroupId: 'string',
      status: 'string',
      template: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

