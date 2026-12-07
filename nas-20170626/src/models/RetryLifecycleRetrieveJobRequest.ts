// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetryLifecycleRetrieveJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the file system.
   * 
   * @example
   * bmcpfs-xxxx
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The ID of the data retrieval task.
   * 
   * **Scenarios**
   * 
   * You can call this operation to retry a data retrieval task when the task enters the `failed` state. Common causes for a task to enter the `failed` state include:
   * - Backend errors occur during data retrieval from the Infrequent Access (IA) or Archive storage class.
   * - The data retrieval request times out.
   * - Temporary faults in the storage layer or network exceptions.
   * 
   * **Before you begin**
   * 
   * Before calling this operation, call [ListLifecycleRetrieveJobs](https://www.alibabacloud.com/help/en/nas/developer-reference/api-nas-2017-06-26-listlifecycleretrievejobs) to query the task list, confirm that the target task is in the `failed` state, and obtain the JobId of the task to retry.
   * 
   * This parameter is required.
   * 
   * @example
   * lrj-nfstest-ia-160****853-hshvw
   */
  jobId?: string;
  static names(): { [key: string]: string } {
    return {
      fileSystemId: 'FileSystemId',
      jobId: 'JobId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSystemId: 'string',
      jobId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

