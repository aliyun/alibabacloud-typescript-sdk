// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSmarttagJobRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the video content. The description supports Chinese characters, English letters, digits, and hyphens (-). It cannot start with a special character and cannot exceed 1 KB in length.
   * 
   * @example
   * example content ****
   */
  content?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * http://exampleBucket.oss-cn-shanghai.aliyuncs.com/mps-test/ai-tag.mp4
   */
  contentAddr?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * application/zip
   */
  contentType?: string;
  input?: string;
  /**
   * @remarks
   * The callback URL. Only HTTP and HTTPS URLs are supported.
   * 
   * @example
   * https://example.com/endpoint/aliyun/ai?id=76401125000***
   */
  notifyUrl?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The additional request parameters, which are represented as a JSON string. Example: `{"needAsrData":true, "needOcrData":false}`. Field descriptions:
   * 
   * - needAsrData: a Boolean value that specifies whether to include the original automatic speech recognition (ASR) result in the analysis result. Default value: false. Valid values: true.
   * 
   * - needOcrData: a Boolean value that specifies whether to include the original optical character recognition (OCR) result in the analysis result. Default value: false. Valid values: true.
   * 
   * - needMetaData: a Boolean value that specifies whether to include metadata in the analysis result. Default value: false. Valid values: true.
   * 
   * - nlpParams: a JSON object that specifies the input parameters of the natural language processing (NLP) operator. Default value: empty (the NLP operator is not used). For more information, see the supplementary description of request parameters.
   * 
   * @example
   * {"needAsrData":true, "needOcrData":false, "nlpParams":{"sourceLanguage":"cn"}}
   */
  params?: string;
  /**
   * @remarks
   * The ID of the MPS queue, which is used to differentiate business scenarios and bind message notifications. You can obtain the ID by choosing **MPS Console** > **Global Settings** > **MPS Queues**. You can leave this parameter empty or set it to a space to use the default MPS queue. The default concurrency of the default MPS queue is 10. To increase the concurrency, submit a [ticket](https://ia.aliyun.com/home?channel=ticket&mark=console-home).
   *  > MPS queues can only be created in the background. For related query and update operations, see [Update an MPS queue](https://help.aliyun.com/document_detail/188374.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  pipelineId?: string;
  /**
   * @remarks
   * The priority of the job in its corresponding MPS queue. Valid values: 0 to 9. A value of 0 indicates the highest priority, and a value of 9 indicates the lowest priority. Default value: 5.
   * 
   * @example
   * 5
   */
  priority?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the template, which is used to specify the analysis algorithm. Related operations: see [Add a template](https://help.aliyun.com/document_detail/602910.html), [Query templates](https://help.aliyun.com/document_detail/187770.html), [Update a template](https://help.aliyun.com/document_detail/187776.html), and [Delete a template](https://help.aliyun.com/document_detail/187775.html).
   * 
   * You can also use public templates:
   * 
   * - NLP analysis: public-nlp
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  templateId?: string;
  /**
   * @remarks
   * The title of the video. The title supports Chinese characters, English letters, digits, and hyphens (-). It cannot start with a special character and cannot exceed 256 bytes in length.
   * 
   * This parameter is required.
   * 
   * @example
   * example-title-****
   */
  title?: string;
  /**
   * @remarks
   * The custom data that is passed through in the callback notification. The data cannot exceed 1 KB in length.
   * 
   * @example
   * {"key":"value"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentAddr: 'ContentAddr',
      contentType: 'ContentType',
      input: 'Input',
      notifyUrl: 'NotifyUrl',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      params: 'Params',
      pipelineId: 'PipelineId',
      priority: 'Priority',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      templateId: 'TemplateId',
      title: 'Title',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentAddr: 'string',
      contentType: 'string',
      input: 'string',
      notifyUrl: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      params: 'string',
      pipelineId: 'string',
      priority: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      templateId: 'string',
      title: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

