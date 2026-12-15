// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSourceModelsResponseBodySourceModelsProject extends $dara.Model {
  /**
   * @remarks
   * The description of the project.
   * 
   * @example
   * production logs
   */
  description?: string;
  /**
   * @remarks
   * The name of the project.
   * 
   * @example
   * example-project
   */
  projectName?: string;
  /**
   * @remarks
   * The region ID of the project.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      projectName: 'projectName',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      projectName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSourceModelsResponseBodySourceModels extends $dara.Model {
  /**
   * @remarks
   * The creation time of the SourceModel. It is a UNIX timestamp in seconds.
   * 
   * @example
   * 1786083942
   */
  createTime?: number;
  /**
   * @remarks
   * The last modified time of the SourceModel. It is a UNIX timestamp in seconds.
   * 
   * @example
   * 1786087542
   */
  lastModifyTime?: number;
  /**
   * @remarks
   * The basic information of the project.
   */
  project?: ListSourceModelsResponseBodySourceModelsProject;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      lastModifyTime: 'lastModifyTime',
      project: 'project',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      lastModifyTime: 'number',
      project: ListSourceModelsResponseBodySourceModelsProject,
    };
  }

  validate() {
    if(this.project && typeof (this.project as any).validate === 'function') {
      (this.project as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSourceModelsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of SourceModels returned in this request.
   * 
   * @example
   * 3
   */
  count?: number;
  /**
   * @remarks
   * The list of models on the current page, sorted in descending order by last modified time. If no matching results are found or the page number is out of bounds, an empty array [] is returned.
   */
  sourceModels?: ListSourceModelsResponseBodySourceModels[];
  /**
   * @remarks
   * The total number of SourceModels that meet the query conditions.
   * 
   * @example
   * 3
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
      sourceModels: 'sourceModels',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      sourceModels: { 'type': 'array', 'itemType': ListSourceModelsResponseBodySourceModels },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.sourceModels)) {
      $dara.Model.validateArray(this.sourceModels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

