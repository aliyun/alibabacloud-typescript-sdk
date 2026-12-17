// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRdGlobalOnceTaskResultInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The task name. This is the task name passed when the global task is initiated and is used to match the most recent root task record. Valid values:
   * - **RefreshAssets**: Synchronize assets.
   * - **CreateOrUpdateAssetGroup**: Create or update an asset group.
   * - **DeleteGroup**: Delete a group.
   * - **ModifyAssetImportant**: Modify asset importance.
   * - **ModifyTagWithUuid**: Modify asset tags.
   * - **DeleteTagWithUuid**: Delete asset tags.
   * - **ModifyPushAllTask**: Deliver a plug-in task.
   * Other names are passed through as one-time task names.
   * 
   * This parameter is required.
   * 
   * @example
   * RefreshAssets
   */
  taskName?: string;
  /**
   * @remarks
   * The task type. Only **RESOURCE_DIRECTORY_JOB** (global task for a resource directory) is supported. Other values return an invalid parameter error.
   * 
   * This parameter is required.
   * 
   * @example
   * RESOURCE_DIRECTORY_JOB
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      taskName: 'TaskName',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      taskName: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

