// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyControlPolicyPositionRequest extends $dara.Model {
  /**
   * @remarks
   * The traffic direction of the IPv4 access control policy for the Internet Border firewall. Valid values:
   * 
   * - in: inbound traffic.
   * - out: outbound traffic.
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  direction?: string;
  /**
   * @remarks
   * The language of the message to receive. Valid values:
   * 
   * - zh (default): Chinese.
   * - en: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The new priority settings for the IPv4 access control policy for the Internet Border firewall.
   * Policy priority is represented by a number. A value of 1 indicates the highest priority. A larger value indicates a lower priority.
   * 
   * > The new priority value must be within the policy priority range of the existing IPv4 policies for the Internet Border firewall. Otherwise, an error occurs when you invoke this operation.
   * > Before invoking this operation, invoke the [DescribePolicyPriorUsed](https://help.aliyun.com/document_detail/138862.html) operation to query the policy priority range of IPv4 policies for a specified traffic direction of the Internet Border firewall.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  newOrder?: string;
  /**
   * @remarks
   * The current priority of the IPv4 access control policy for the Internet Border firewall that you want to modify.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  oldOrder?: string;
  /**
   * @remarks
   * The source IP address of the requester.
   * 
   * @example
   * 192.0.XX.XX
   * 
   * @deprecated
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      lang: 'Lang',
      newOrder: 'NewOrder',
      oldOrder: 'OldOrder',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      lang: 'string',
      newOrder: 'string',
      oldOrder: 'string',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

