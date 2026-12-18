// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteLifecycleRetrieveJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the file system.
   * 
   * @example
   * bmcpfs-02001ux5qhk6x****
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The ID of the data retrieval task.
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

