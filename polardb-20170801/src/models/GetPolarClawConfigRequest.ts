// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPolarClawConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The application ID. Usage notes: In the Prerequisites section, specify that the ApplicationId can be obtained by calling DescribeApplications (filtering by ApplicationType=polardb_polarclaw), and indicate the retrieval path in the ApplicationId parameter description.
   * 
   * This parameter is required.
   * 
   * @example
   * pa-**************
   */
  applicationId?: string;
  /**
   * @remarks
   * The JSONPath dot-notation path used to filter configuration sections. If this parameter is left empty, all configurations are returned.
   * 
   * @example
   * models
   */
  configPath?: string;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      configPath: 'ConfigPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      configPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

