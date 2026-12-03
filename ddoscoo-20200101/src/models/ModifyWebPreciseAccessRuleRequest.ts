// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebPreciseAccessRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The domain of the website.
   * 
   * > You must configure a forwarding rule for the domain. You can call the [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) operation to query all domains.
   * 
   * This parameter is required.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The validity period of the rule, in seconds. This parameter applies only when **action** is set to **block**. Requests that match the rule are blocked for the specified duration. If you do not specify this parameter, the rule is permanently effective.
   * 
   * @example
   * 600
   */
  expires?: number;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro instance belongs. If you do not specify this parameter, the instance belongs to the default resource group.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The configuration of the precise access control rule, specified as a JSON-formatted string. The string has the following structure:
   * 
   * - **action**: String. Required. The action to perform on matching requests. Valid values:
   * 
   *   - **accept**: Allows the request.
   * 
   *   - **block**: Blocks the request.
   * 
   *   - **challenge**: Initiates a challenge to verify the request.
   * 
   *   - **watch**: Monitors the request.
   * 
   * - **name**: String. Required. The name of the rule.
   * 
   * - **condition**: Map. Required. The match conditions. The structure is as follows:
   * 
   *   > If you specify multiple match conditions, they are evaluated with a logical AND.
   * 
   *   - **field**: String. Required. The match field.
   * 
   *   - **match_method**: String. Required. The match method.
   * 
   *     > For information about the valid values for **field** and **match_method**, see the "Additional information about request parameters" section.
   * 
   *   - **content**: String. The value to match. You can specify either this parameter or `content_list`.
   * 
   *   - **content_list**: String. A list of values to match. You can specify either this parameter or `content`.
   * 
   *   > For information about the valid values for **match_method** and **content/content_list**, see the "Additional information about request parameters" section.
   * 
   * - **header_name**: String. Optional. The name of the request header. This parameter applies only when **field** is set to **header**.
   * 
   * - **case_insensitive**: Boolean. Optional. The default value is false. Valid values:
   * 
   *   - **false**: case-sensitive
   * 
   *   - **true**: case-insensitive
   * 
   * This parameter is required.
   * 
   * @example
   * [{"action":"block","name":"testrule","condition":[{"field":"uri","match_method":"contain","content":"/test/123"}]}]
   */
  rules?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      expires: 'Expires',
      resourceGroupId: 'ResourceGroupId',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      expires: 'number',
      resourceGroupId: 'string',
      rules: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

