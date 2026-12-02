// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSmsTemplateListShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The template audit status.
   * 
   * @example
   * 1
   */
  auditStatus?: number;
  ownerId?: number;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The signature name.
   * 
   * @example
   * SampleSignature
   */
  signName?: string;
  /**
   * @remarks
   * The template code.
   * 
   * @example
   * SMS_1688168
   */
  templateCode?: string;
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * TemplateName
   */
  templateName?: string;
  /**
   * @remarks
   * The template tag.
   * 
   * @example
   * [{"TagKey":"test2","TagValue":"test modification,test22"},{"TagKey":"book","TagValue":"sanguo"}]
   */
  templateTag?: string;
  /**
   * @remarks
   * The templatetype.
   * 
   * @example
   * 0
   */
  templateType?: number;
  /**
   * @remarks
   * The template status.
   */
  usableStateListShrink?: string;
  static names(): { [key: string]: string } {
    return {
      auditStatus: 'AuditStatus',
      ownerId: 'OwnerId',
      pageIndex: 'PageIndex',
      pageSize: 'PageSize',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      templateName: 'TemplateName',
      templateTag: 'TemplateTag',
      templateType: 'TemplateType',
      usableStateListShrink: 'UsableStateList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditStatus: 'number',
      ownerId: 'number',
      pageIndex: 'number',
      pageSize: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signName: 'string',
      templateCode: 'string',
      templateName: 'string',
      templateTag: 'string',
      templateType: 'number',
      usableStateListShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

