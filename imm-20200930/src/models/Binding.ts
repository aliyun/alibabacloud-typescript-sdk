// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Binding extends $dara.Model {
  /**
   * @remarks
   * The timestamp when the association between the dataset and the OSS bucket was created, in RFC3339Nano format.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the dataset.
   * 
   * @example
   * dataset001
   */
  datasetName?: string;
  /**
   * @remarks
   * The scan type. Valid values:
   * 
   * - FullScanning: A full scan is in progress.
   * - IncrementalScanning: An incremental scan is in progress.
   * 
   * @example
   * FullScanning
   */
  phase?: string;
  /**
   * @remarks
   * The name of the project.
   * 
   * @example
   * immtest
   */
  projectName?: string;
  /**
   * @remarks
   * Reason
   * 
   * @example
   * Suspended
   */
  reason?: string;
  /**
   * @remarks
   * The state of the association between the dataset and the OSS bucket. Valid values:
   * 
   * - Ready: The association is being prepared after creation.
   * - Stopped: The association is suspended.
   * - Running: The association is running.
   * - Retrying: The association creation is being retried.
   * - Failed: The association failed to be created.
   * - Deleted: The association is deleted.
   * 
   * @example
   * Running
   */
  state?: string;
  /**
   * @remarks
   * The URI of the Object Storage Service (OSS) bucket associated with the dataset.
   * 
   * The OSS bucket URI is in the `oss://${bucketname}` format, where `bucketname` is the name of the OSS bucket that resides in the same region as the current project.
   * 
   * @example
   * oss://examplebucket
   */
  URI?: string;
  /**
   * @remarks
   * The timestamp when the association between the dataset and the OSS bucket was updated, in RFC3339Nano format.
   * 
   * >After an association is created, if it has not been suspended or restarted, the update timestamp is the same as the creation timestamp.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      datasetName: 'DatasetName',
      phase: 'Phase',
      projectName: 'ProjectName',
      reason: 'Reason',
      state: 'State',
      URI: 'URI',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      datasetName: 'string',
      phase: 'string',
      projectName: 'string',
      reason: 'string',
      state: 'string',
      URI: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

