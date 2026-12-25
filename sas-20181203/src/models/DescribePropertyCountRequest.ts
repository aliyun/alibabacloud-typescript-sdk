// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyCountRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The fingerprint type. Separate multiple values with commas. Valid values:
   * 
   * - **port**: Port.
   * - **process**: Process.
   * - **software**: Software.
   * - **user**: Account.
   * - **cron**: Scheduled task.
   * - **sca**: Middleware.
   * - **web**: Website.
   * - **database**: Database.
   * - **lkm**: Kernel module.
   * - **autorun**: Startup item.
   * - **web_server**: Web service.
   * 
   * @example
   * port,process
   */
  type?: string;
  /**
   * @remarks
   * The UUIDs of the assets to query. Separate multiple UUIDs with commas.
   * 
   * @example
   * 9658314a-7609-4426-afc4-2c924072****,
   * 9658314a-7609-4426-afc4-2c924072****
   */
  uuidList?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      type: 'string',
      uuidList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

