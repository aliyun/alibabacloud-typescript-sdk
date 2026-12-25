// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The numeric ID of the alert rule template. The value must be an integer greater than 0. You must specify at least one of id and uuid. If both are specified and uuid is not empty, the query is performed based on uuid.
   * 
   * @example
   * 1234567890
   */
  id?: number;
  /**
   * @remarks
   * The language identifier. This parameter is optional. The language of the returned content is based on the text stored in the template.
   * 
   * @example
   * zh-CN
   */
  lang?: string;
  /**
   * @remarks
   * The unique identifier of the alert rule template, which corresponds to the returned data.uuid. You must specify at least one of id and uuid. If both are specified and uuid is not empty, the query is performed based on uuid.
   * 
   * @example
   * template-6f3a2d10-9c48-4b7e-8a63-5d2c0e71f924
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      lang: 'lang',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      lang: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

