// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCardSmsTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The manufacturers to which the template is submitted. Valid values:
   * 
   * - **HuaWei**: Huawei.
   * - **XiaoMi**: Xiaomi.
   * - **OPPO**: OPPO.
   * - **VIVO**: VIVO.
   * - **MEIZU**: Meizu.
   * - **HONOR**: Honor.
   * 
   * > If this parameter is not specified, the system automatically matches the mobile phone manufacturers that support the template.
   * 
   * @example
   * ["HuaWei","XiaoMi"]
   */
  factorys?: string;
  /**
   * @remarks
   * The description of the uploaded template.
   * 
   * @example
   * Image-text template.
   */
  memo?: string;
  /**
   * @remarks
   * The content of the card SMS template.
   * 
   * > - For descriptions of fields such as Template, ExtendInfo, TemplateContent, TmpCard, and Action, see [Card SMS template parameter field descriptions](https://help.aliyun.com/document_detail/434929.html).
   * > - The content structure varies depending on the type of card SMS template. For more information, see [Card SMS template examples](https://help.aliyun.com/document_detail/435361.html).
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *        "extendInfo":{
   *               "scene":"HMOVM image-text",
   *               "purpose":"2",
   *               "userExt":{
   *                      "outId":"1234554321"
   *               }
   *        },
   *        "templateContent":{
   *               "pages":[
   *                      {
   * "tmpCards":[
   *                                    {
   *                                           "type":"IMAGE",
   *                                           "srcType":1,
   *                                           "src":"28755",
   *                                           "actionType":"OPEN_APP",
   *                                           "action":{
   *                                                  "target":"https://s.tb.cn/c.KxzZ",
   *                                                  "merchantName":"Test-Image-text template",
   *                                                  "packageName":[
   *                                                         "com.taobao.taobao"],
   *                                                  "floorUrl":"https://s.tb.cn/c.KxzZ"
   *                                           },
   *                                           "positionNumber":1
   *                                    },
   *                                    {
   *                                           "type":"TEXT",
   *                                           "content":"Test- BENZ AMG 2020 Test Drive Invitation",
   *                                           "isTextTitle":true,
   *                                           "positionNumber":2
   *                                    },
   *                                    {
   *                                           "type":"TEXT",
   *                                           "content":"Test-Mercedes-Benz, innovation and passion never die. As an automobile XXXX",
   *                                           "isTextTitle":false,
   *                                           "positionNumber":3
   *                                    },
   *                                    {
   *                                           "type":"BUTTON",
   *                                           "content":"Book a test drive",
   *                                           "actionType":"OPEN_BROWSER",
   *                                           "action":{
   *                                                  "target":"https://www.mercedes-benz.com.cn",
   *                                                  "merchantName":"Test-Redirecting to Mercedes-Benz"
   * },
   *                                           "positionNumber":4
   *                                    }]
   *                      }]
   *        },
   *        "cardSignName":"Alibaba Cloud",
   *        "cardType":5,
   *        "companyName": "Company name"
   * }
   */
  template?: { [key: string]: any };
  /**
   * @remarks
   * The name of the card SMS template.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud image-text template.
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      factorys: 'Factorys',
      memo: 'Memo',
      template: 'Template',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      factorys: 'string',
      memo: 'string',
      template: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      templateName: 'string',
    };
  }

  validate() {
    if(this.template) {
      $dara.Model.validateMap(this.template);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

