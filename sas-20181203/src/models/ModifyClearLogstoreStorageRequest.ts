// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyClearLogstoreStorageRequest extends $dara.Model {
  /**
   * @remarks
   * The request source identifier. Set the value to **sas**.
   * 
   * @example
   * sas
   */
  from?: string;
  /**
   * @remarks
   * Specifies the language for the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the Logstore for user log storage.
   * 
   * @example
   * sas_sls_storage
   */
  userLogStore?: string;
  /**
   * @remarks
   * The user project.
   * 
   * @example
   * sas-log-1234(uid)-cn-hangzhou
   */
  userProject?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'From',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      userLogStore: 'UserLogStore',
      userProject: 'UserProject',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      userLogStore: 'string',
      userProject: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

