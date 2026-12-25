// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeForecastAgentRequest extends $dara.Model {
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
   * The unique identifier of the database backup client on the destination server.
   * >Call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to obtain this parameter.
   * 
   * @example
   * j1e98rqubjltx4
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

