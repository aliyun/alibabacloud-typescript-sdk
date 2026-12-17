// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMediaWorkflowExecutionsRequest extends $dara.Model {
  /**
   * @remarks
   * The OSS bucket of the input file specified for the media workflow. The URL must follow RFC 3986 (UTF-8 encoded and URL-encoded for reserved characters). For more information, see [URL encoding](https://help.aliyun.com/document_detail/423796.html).
   * 
   * @example
   * http://example-****.cn-hangzhou.aliyuncs.com/test****.flv
   */
  inputFileURL?: string;
  /**
   * @remarks
   * The maximum number of media workflow execution instances to return. Valid values: `[1,100]`. Default value: **10**.
   * 
   * @example
   * 1
   */
  maximumPageSize?: number;
  /**
   * @remarks
   * The ID of the media workflow for which you want to query execution instances. You can obtain the ID from the **MPS console** > **Workflow Management** > **Workflow Settings**.
   * 
   * @example
   * 43b7335a4b1d4fe883670036affb****
   */
  mediaWorkflowId?: string;
  /**
   * @remarks
   * The name of the media workflow. You can obtain the name from the **MPS console** > **Workflow Management** > **Workflow Settings**.
   * 
   * @example
   * example-mediaworkflow-****
   */
  mediaWorkflowName?: string;
  /**
   * @remarks
   * The token used to return the next page. The token is a 32-bit UUID. When you request the first page, leave NextPageToken empty. When you request subsequent pages, pass the NextPageToken value returned from the previous page.
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  nextPageToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      inputFileURL: 'InputFileURL',
      maximumPageSize: 'MaximumPageSize',
      mediaWorkflowId: 'MediaWorkflowId',
      mediaWorkflowName: 'MediaWorkflowName',
      nextPageToken: 'NextPageToken',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputFileURL: 'string',
      maximumPageSize: 'number',
      mediaWorkflowId: 'string',
      mediaWorkflowName: 'string',
      nextPageToken: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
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

