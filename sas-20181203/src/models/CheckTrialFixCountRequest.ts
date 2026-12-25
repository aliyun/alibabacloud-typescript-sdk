// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckTrialFixCountRequest extends $dara.Model {
  /**
   * @remarks
   * The information about the vulnerability to be handled. This parameter is in JSON format and includes the following fields:
   * 
   * - **name**: The name of the vulnerability.
   * - **uuid**: The UUID of the server where the vulnerability exists.
   * - **tag**: The tag of the vulnerability. Valid values:
   *     - **oval**: Linux software vulnerability
   *     - **system**: Windows system vulnerability
   *     - **cms**: Web-CMS vulnerability
   * 
   * > Pass this parameter by using Info or by using a combination of VulNames and Uuids.
   * 
   * @example
   * [{\"name\":\"oval:com.redhat.rhsa:def:20192143\",\"uuid\":\"80ee3226-1f96-4da0-a3ed-55c104e2****\",\"tag\":\"oval\"}]
   */
  info?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the vulnerability to be fixed. Valid values:
   * 
   * - **cve**: Linux vulnerability
   * - **sys**: Windows vulnerability
   * - **cms**: Web-CMS vulnerability
   * 
   * This parameter is required.
   * 
   * @example
   * cve
   */
  type?: string;
  /**
   * @remarks
   * The list of server UUIDs.
   */
  uuids?: string[];
  /**
   * @remarks
   * The collection of vulnerability names.
   */
  vulNames?: string[];
  static names(): { [key: string]: string } {
    return {
      info: 'Info',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
      uuids: 'Uuids',
      vulNames: 'VulNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      info: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
      uuids: { 'type': 'array', 'itemType': 'string' },
      vulNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuids)) {
      $dara.Model.validateArray(this.uuids);
    }
    if(Array.isArray(this.vulNames)) {
      $dara.Model.validateArray(this.vulNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

