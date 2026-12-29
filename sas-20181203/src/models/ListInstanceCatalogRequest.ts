// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstanceCatalogRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to skip filtering the currently effective predefined asset scope. Valid values:
   * - **true**: Skips filtering.
   * - **false**: Filters the scope. This is the default value.
   * 
   * @example
   * true
   */
  allType?: boolean;
  /**
   * @remarks
   * The language of the request and response messages. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to filter assets that support custom checks. Valid values:
   * 
   * - **true**: Filters assets that support custom checks.
   * - **false**: Includes all checked assets. This is the default value.
   * 
   * @example
   * true
   */
  onlyCustom?: boolean;
  /**
   * @remarks
   * The region ID of the instance to query. Valid values:
   * 
   * - **cn-hangzhou**: Center
   * - **ap-southeast-1**: Singapore
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The IDs of the requirements.
   */
  requirementIds?: number[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The IDs of the standards.
   */
  standardIds?: number[];
  /**
   * @remarks
   * The sources of the tasks.
   */
  taskSources?: string[];
  /**
   * @remarks
   * The types of the check standards.
   */
  types?: string[];
  static names(): { [key: string]: string } {
    return {
      allType: 'AllType',
      lang: 'Lang',
      onlyCustom: 'OnlyCustom',
      regionId: 'RegionId',
      requirementIds: 'RequirementIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      standardIds: 'StandardIds',
      taskSources: 'TaskSources',
      types: 'Types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allType: 'boolean',
      lang: 'string',
      onlyCustom: 'boolean',
      regionId: 'string',
      requirementIds: { 'type': 'array', 'itemType': 'number' },
      resourceDirectoryAccountId: 'number',
      standardIds: { 'type': 'array', 'itemType': 'number' },
      taskSources: { 'type': 'array', 'itemType': 'string' },
      types: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.requirementIds)) {
      $dara.Model.validateArray(this.requirementIds);
    }
    if(Array.isArray(this.standardIds)) {
      $dara.Model.validateArray(this.standardIds);
    }
    if(Array.isArray(this.taskSources)) {
      $dara.Model.validateArray(this.taskSources);
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

