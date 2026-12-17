// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAIImageAuditJobRequest extends $dara.Model {
  /**
   * @remarks
   * The image review engine. If this parameter is not specified, MTS review is used. If you set this parameter to `GreenEnhanced`, Content Moderation Enhanced Edition is used.
   * 
   * @example
   * GreenEnhanced
   */
  censorProvider?: string;
  /**
   * @remarks
   * The image review service name when you use Content Moderation Enhanced Edition for review. If this parameter is not specified, `baselineCheck` (general baseline check) is used.
   * 
   * @example
   * baselineCheck
   */
  imageService?: string;
  /**
   * @remarks
   * The configuration information of the review task.
   * - Other configuration items for the review task. Currently, only the ResourceType field is supported. This field specifies the media file type, and the review standards and rules can be adjusted based on the type.
   * - ResourceType usage instructions: Only letters, digits, and underscores are allowed.
   * 
   * >- You can customize the ResourceType field based on the usage instructions. After customization, [fill out the Yida form](https://yida.alibaba-inc.com/o/ticketapply) and commit it to Alibaba Cloud for spooling before the changes take effect.
   * >- To adjust the review standards and rules for a specific ResourceType, [fill out the Yida form](https://yida.alibaba-inc.com/o/ticketapply) to request technical support.
   * 
   * @example
   * {"ResourceType":"****_short_video"}
   */
  mediaAuditConfiguration?: string;
  /**
   * @remarks
   * The image ID.
   * 
   * The unique identifier of the image returned after the image is uploaded to ApsaraVideo VOD.
   * 
   * Before uploading the image, call the [CreateUploadImage](~~CreateUploadImage~~) operation to obtain the upload URL and credential, and then upload the file. The CreateUploadImage operation only retrieves the upload URL and credential and does not upload the file.
   * 
   * This parameter is required.
   * 
   * @example
   * f1aa3024aee64*****6dc8ca20dbc320
   */
  mediaId?: string;
  ownerAccount?: string;
  ownerId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: string;
  /**
   * @remarks
   * The image review parameters passed to Content Moderation Enhanced Edition, in JSON string format. You can use `dataId` to identify the image to be reviewed. ApsaraVideo VOD automatically populates `imageUrl` and overwrites any passed value with the same name. If JSON parsing fails, the system ignores the custom parameters.
   * 
   * @example
   * {"dataId":"image-audit-001"}
   */
  serviceParameters?: string;
  /**
   * @remarks
   * The AI template ID. You can obtain the ID by using one of the following methods:
   * - Call the [Add an AI template](https://help.aliyun.com/document_detail/102930.html) operation. The AI template ID is the value of the TemplateId response parameter.
   * - After the AI template is added, call the [Query AI templates](https://help.aliyun.com/document_detail/102936.html) operation to query the AI template ID. The ID is the value of the TemplateId response parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * a07a7f7d7d10eb9fd999e56ecc****
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      censorProvider: 'CensorProvider',
      imageService: 'ImageService',
      mediaAuditConfiguration: 'MediaAuditConfiguration',
      mediaId: 'MediaId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      serviceParameters: 'ServiceParameters',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      censorProvider: 'string',
      imageService: 'string',
      mediaAuditConfiguration: 'string',
      mediaId: 'string',
      ownerAccount: 'string',
      ownerId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'string',
      serviceParameters: 'string',
      templateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

