// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataQualityTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the custom rule template. You can obtain the ID from the `PageInfo.DataQualityTemplates[].Id` parameter in the response of the [ListDataQualityTemplates](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityTemplates) operation.
   * 
   * @example
   * USER_DEFINED:2001
   */
  id?: string;
  /**
   * @remarks
   * The account ID of the owner.
   * 
   * @example
   * 95279527****
   */
  owner?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * 100001
   */
  projectId?: number;
  /**
   * @remarks
   * The rule template configuration, passed as a string in YAML format. For more information about the configuration items, see [Data quality spec configuration](https://help.aliyun.com/document_detail/2963394.html).
   * 
   * @example
   * name: Order table row count check
   * catalog: Data quality/Completeness
   * assertion: "row_count > 0"
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      owner: 'Owner',
      projectId: 'ProjectId',
      spec: 'Spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      owner: 'string',
      projectId: 'number',
      spec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

