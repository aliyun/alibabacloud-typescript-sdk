// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelineRunsRequest extends $dara.Model {
  /**
   * @remarks
   * The creator of the deployment pipeline. This parameter is used as a filter condition.
   * 
   * @example
   * 110755000425****
   */
  creator?: string;
  /**
   * @remarks
   * The lower bound of the last update time of the pipeline. The value is a UNIX timestamp in milliseconds and is inclusive. You can specify only the lower bound. If you do not specify this parameter, the lower bound is not limited. If you specify both this parameter and ModifyTimeTo, the value of this parameter must be less than or equal to the value of ModifyTimeTo. This parameter is used to filter the last update time of the pipeline and does not indicate the exact time of the production offline event.
   * 
   * @example
   * 1793548800000
   */
  modifyTimeFrom?: number;
  /**
   * @remarks
   * The upper bound of the last update time of the pipeline. The value is a UNIX timestamp in milliseconds and is inclusive. You can specify only the upper bound. If you do not specify this parameter, the upper bound is not limited. If you specify both this parameter and ModifyTimeFrom, the value of this parameter must be greater than or equal to the value of ModifyTimeFrom. This parameter is used to filter the last update time of the pipeline and does not indicate the exact time of the production offline event.
   * 
   * @example
   * 1793635200000
   */
  modifyTimeTo?: number;
  /**
   * @remarks
   * The ID of the deployment object.
   * 
   * @example
   * 860438872620113XXXX
   */
  objectId?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the [DataWorks console](https://workbench.data.aliyun.com/console) and go to the Workspace Management page to obtain the ID.
   * 
   * This parameter specifies the DataWorks workspace in which you invoke the current API.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The current status of the deployment pipeline. This parameter is used as a filter condition.
   * 
   * Valid values:
   * 
   * - Init: The pipeline is initialized.
   * - Running: The pipeline is running.
   * - Success: The pipeline succeeded.
   * - Fail: The pipeline failed.
   * - Termination: The pipeline is terminated.
   * - Cancel: The pipeline is canceled.
   * 
   * @example
   * Running
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      creator: 'Creator',
      modifyTimeFrom: 'ModifyTimeFrom',
      modifyTimeTo: 'ModifyTimeTo',
      objectId: 'ObjectId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creator: 'string',
      modifyTimeFrom: 'number',
      modifyTimeTo: 'number',
      objectId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

