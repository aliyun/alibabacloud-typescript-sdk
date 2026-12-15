// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ETLConfigurationSink extends $dara.Model {
  /**
   * @remarks
   * The AccessKey ID authorized to write to the destination logstore.
   * 
   * @example
   * NWzSovGxxxxxxxZoMDTmPndT
   * 
   * @deprecated
   */
  accessKeyId?: string;
  /**
   * @remarks
   * The AccessKey Secret authorized to write to the destination logstore.
   * 
   * @example
   * xxxxxxxxxxxxxx
   * 
   * @deprecated
   */
  accessKeySecret?: string;
  /**
   * @remarks
   * The result sets to write.
   */
  datasets?: string[];
  /**
   * @remarks
   * The endpoint of the region where the destination project is located.
   * 
   * @example
   * cn-hangzhou.log.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The destination logstore name.
   * 
   * This parameter is required.
   * 
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The output destination name.
   * 
   * This parameter is required.
   * 
   * @example
   * test-etljob
   */
  name?: string;
  /**
   * @remarks
   * The destination project name.
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  project?: string;
  /**
   * @remarks
   * The ARN of the role authorized to write to the destination logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::13234:role/logtarget
   */
  roleArn?: string;
  static names(): { [key: string]: string } {
    return {
      accessKeyId: 'accessKeyId',
      accessKeySecret: 'accessKeySecret',
      datasets: 'datasets',
      endpoint: 'endpoint',
      logstore: 'logstore',
      name: 'name',
      project: 'project',
      roleArn: 'roleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKeyId: 'string',
      accessKeySecret: 'string',
      datasets: { 'type': 'array', 'itemType': 'string' },
      endpoint: 'string',
      logstore: 'string',
      name: 'string',
      project: 'string',
      roleArn: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.datasets)) {
      $dara.Model.validateArray(this.datasets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

