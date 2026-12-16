// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityTemplateResponseBodyDataQualityTemplate extends $dara.Model {
  /**
   * @remarks
   * The creation time of the rule template. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1606724043000
   */
  createTime?: number;
  /**
   * @remarks
   * The creator of the data quality rule template.
   * 
   * @example
   * 238428342865
   */
  createUser?: string;
  /**
   * @remarks
   * The ID of the data quality rule template.
   * 
   * @example
   * USER_DEFINED:2001
   */
  id?: string;
  /**
   * @remarks
   * The last modification time of the rule template. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1606724043000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The user who last updated the data quality rule template.
   * 
   * @example
   * 238428342865
   */
  modifyUser?: string;
  /**
   * @remarks
   * The owner of the data quality rule template.
   * 
   * @example
   * 238428342865
   */
  owner?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * 97535
   */
  projectId?: number;
  /**
   * @remarks
   * The specific configurations of the data quality rule template. For more information, see [Data quality spec configuration instructions](https://help.aliyun.com/document_detail/2963394.html).
   * 
   * @example
   * name: Order table row count check
   * catalog: Data quality/Completeness
   * assertion: "row_count > 0"
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      createUser: 'CreateUser',
      id: 'Id',
      modifyTime: 'ModifyTime',
      modifyUser: 'ModifyUser',
      owner: 'Owner',
      projectId: 'ProjectId',
      spec: 'Spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      createUser: 'string',
      id: 'string',
      modifyTime: 'number',
      modifyUser: 'string',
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

export class GetDataQualityTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data quality rule template.
   */
  dataQualityTemplate?: GetDataQualityTemplateResponseBodyDataQualityTemplate;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc14115***159376359
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataQualityTemplate: 'DataQualityTemplate',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityTemplate: GetDataQualityTemplateResponseBodyDataQualityTemplate,
      requestId: 'string',
    };
  }

  validate() {
    if(this.dataQualityTemplate && typeof (this.dataQualityTemplate as any).validate === 'function') {
      (this.dataQualityTemplate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

