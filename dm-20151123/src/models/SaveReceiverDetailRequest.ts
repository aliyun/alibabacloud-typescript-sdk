// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveReceiverDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The recipient email addresses and template parameters in array format.
   * 
   * @example
   * [{ "Email": "example@alimail.com","CustomData": {"name":"Tom","age":"30"}}]
   */
  customDetail?: string;
  /**
   * @remarks
   * The content. You can upload multiple recipients at a time. A maximum of 500 records can be uploaded each time. Each record is enclosed in braces {} and separated by commas. Example:
   * 
   * [{ },{ },{ }...]. The format of the content in the braces is as follows:
   * 
   * [{"b":"birthday","e":"xxx@example.net","g":"gender","m":"mobile","n":"nickname","u":"name"}]. Pass the value as a string, not a list.
   * 
   * If a duplicate recipient address is inserted, "ErrorCount": 1 is returned.
   * 
   * @example
   * [{"b":"birthday","e":"xxx@alibaba-inc.com","g":"gender","m":"mobile","n":"nickname","u":"name"}]
   */
  detail?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the recipient list.
   * 
   * This parameter is required.
   * 
   * @example
   * 34642
   */
  receiverId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      customDetail: 'CustomDetail',
      detail: 'Detail',
      ownerId: 'OwnerId',
      receiverId: 'ReceiverId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customDetail: 'string',
      detail: 'string',
      ownerId: 'number',
      receiverId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

