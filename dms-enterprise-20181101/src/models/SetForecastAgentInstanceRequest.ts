// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetForecastAgentInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the data lake resides.
   * 
   * @example
   * cn-hangzhou
   */
  dataRegion?: string;
  /**
   * @remarks
   * The unique identifier of the database backup client for the destination server to be restored.
   * >You can call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to obtain this parameter.
   * 
   * @example
   * v1dhf8mn8i298s
   */
  instanceUuid?: string;
  static names(): { [key: string]: string } {
    return {
      dataRegion: 'DataRegion',
      instanceUuid: 'InstanceUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataRegion: 'string',
      instanceUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

