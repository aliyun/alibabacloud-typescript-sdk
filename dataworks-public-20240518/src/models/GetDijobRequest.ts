// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDIJobRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated. Use the Id field instead.
   * 
   * @example
   * 11588
   * 
   * @deprecated
   */
  DIJobId?: number;
  /**
   * @remarks
   * The ID of the data integration synchronization task. You can obtain the ID from the `PagingInfo.DIJobs[].Id` parameter returned by the [ListDIJobs](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDIJobs) operation.
   * 
   * @example
   * 11588
   */
  id?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can call the ListProjects operation to obtain the workspace ID.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * Specifies whether to return detailed configuration information. The detailed configuration information includes TransformationRules, TableMappings, and JobSettings. Default value: true.
   * 
   * @example
   * true
   */
  withDetails?: boolean;
  static names(): { [key: string]: string } {
    return {
      DIJobId: 'DIJobId',
      id: 'Id',
      projectId: 'ProjectId',
      withDetails: 'WithDetails',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DIJobId: 'number',
      id: 'number',
      projectId: 'number',
      withDetails: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

