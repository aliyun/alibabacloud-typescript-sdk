// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmarttagJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the smart tag job to query. You can obtain the ID from the response parameters of the [Submit a smart tag job](https://help.aliyun.com/document_detail/163486.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  jobId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The additional request parameters, represented as a JSON string. Example: `{"labelResultType":"auto"}`. The labelResultType parameter is of the String type. Valid values:
   * 
   * - **auto**: machine tagging results.
   * 
   * - **hmi**: human-machine collaboration results.
   * 
   * @example
   * {"labelResultType":"auto"}
   */
  params?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      params: 'Params',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      params: 'string',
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

