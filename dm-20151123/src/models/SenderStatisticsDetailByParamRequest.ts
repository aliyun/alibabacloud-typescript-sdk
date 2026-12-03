// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SenderStatisticsDetailByParamRequest extends $dara.Model {
  /**
   * @remarks
   * The sender address. If you do not specify this parameter, all sender addresses are queried.
   * 
   * > You can leave **AccountName**, **TagName**, and **ToAddress** unspecified. If you specify any of these parameters, you can pass only one of them. You cannot pass a combination of two or more parameters.
   * 
   * @example
   * s***@example.net
   */
  accountName?: string;
  /**
   * @remarks
   * The ID of the configuration set.
   * 
   * @example
   * 95437e39-5433-4c6c-8b66-0c4eac2f4d97
   * 
   * **if can be null:**
   * true
   */
  configSetId?: string;
  /**
   * @remarks
   * The end time. The time span between the start time and the end time cannot exceed 30 days. Format: yyyy-MM-dd HH:mm.
   * 
   * @example
   * 2021-04-29 00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The ID of the dedicated IP address pool.
   * 
   * @example
   * e42a4d8e-66e0-4ea3-88aa-74c66c661cef
   * 
   * **if can be null:**
   * true
   */
  ipPoolId?: string;
  /**
   * @remarks
   * Specifies the number of results to return for the current request. Valid values: 1 to 100.
   * 
   * @example
   * 5
   */
  length?: number;
  /**
   * @remarks
   * The offset for pagination. If more results are available, set the return value to the NextStart parameter in the next request.
   * 
   * @example
   * 90f0243616#203#a***@example.net-1658817837#a***@example.net.247475288187
   */
  nextStart?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The start time. The time span between the start time and the end time cannot exceed 30 days. Format: yyyy-MM-dd HH:mm.
   * 
   * @example
   * 2021-04-28 00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The delivery result. If you do not specify this parameter, all statuses are queried. Valid values:
   * 
   * - 0: Success.
   * - 2: Invalid address.
   * - 3: Spam.
   * - 4: Failure.
   * 
   * @example
   * 0
   */
  status?: number;
  /**
   * @remarks
   * The email tag. If you do not specify this parameter, all tags are queried.
   * When you send emails over SMTP, refer to the email tracking example to specify the TagName field and its corresponding value for the X-AliDM-Trace field.
   * 
   * @example
   * EmailQuestionnaireHelioscam
   */
  tagName?: string;
  /**
   * @remarks
   * The recipient address. If you do not specify this parameter, all recipient addresses are queried.
   * 
   * @example
   * b***@example.net
   */
  toAddress?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      configSetId: 'ConfigSetId',
      endTime: 'EndTime',
      ipPoolId: 'IpPoolId',
      length: 'Length',
      nextStart: 'NextStart',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      startTime: 'StartTime',
      status: 'Status',
      tagName: 'TagName',
      toAddress: 'ToAddress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      configSetId: 'string',
      endTime: 'string',
      ipPoolId: 'string',
      length: 'number',
      nextStart: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      startTime: 'string',
      status: 'number',
      tagName: 'string',
      toAddress: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

