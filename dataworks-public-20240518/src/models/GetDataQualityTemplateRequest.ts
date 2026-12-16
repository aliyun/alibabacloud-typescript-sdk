// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality rule template. You can use the `Id` returned when the template is created, or obtain it from `PageInfo.DataQualityTemplates[].Id` in the response of [ListDataQualityTemplates](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityTemplates).
   * 
   * @example
   * USER_DEFINED:2001
   */
  id?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

