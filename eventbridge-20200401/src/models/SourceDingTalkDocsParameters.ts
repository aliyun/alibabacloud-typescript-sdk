// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SourceDingTalkDocsParameters extends $dara.Model {
  /**
   * @remarks
   * The AppKey (Client ID) of the DingTalk internal enterprise application, obtained after creating an application on the DingTalk Open Platform.
   * 
   * @example
   * dingxxxxxxxxxxxx
   */
  appKey?: string;
  /**
   * @remarks
   * The AppSecret (Client Secret) of the DingTalk internal enterprise application, obtained after creating an application on the DingTalk Open Platform.
   * 
   * @example
   * yO3hEYiSjkBVxxxx
   */
  appSecret?: string;
  /**
   * @remarks
   * The document load mode. Valid values: block (split by first-level blocks, one event per document block, supports block-level resumption within the document) and single (one event per entire document). Default value: single.
   * 
   * @example
   * single
   */
  loadMode?: string;
  /**
   * @remarks
   * The userId of the operator, which can be viewed in the address book of the DingTalk Admin Console and must be a member of the target knowledge base. The connector automatically exchanges it for a unionId.
   * 
   * @example
   * 012345678901234567
   */
  userId?: string;
  /**
   * @remarks
   * The name of the DingTalk knowledge base, which requires an exact match.
   * 
   * @example
   * Product Documentation Center
   */
  workspaceName?: string;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      appSecret: 'AppSecret',
      loadMode: 'LoadMode',
      userId: 'UserId',
      workspaceName: 'WorkspaceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      appSecret: 'string',
      loadMode: 'string',
      userId: 'string',
      workspaceName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

