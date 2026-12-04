// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLivyServerRequest extends $dara.Model {
  /**
   * @remarks
   * The runtime configuration of the Livy server. Both keys and values are strings.
   * 
   * @example
   * {"livy.server.spark.total.capacity":"50"}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * The name of the Livy server. The name must be unique within the same user and can contain letters, digits, underscores (_), and hyphens (-).
   * 
   * @example
   * livy-demo
   */
  name?: string;
  /**
   * @remarks
   * The name of the MaxCompute project to which the Livy server belongs.
   * 
   * @example
   * spark_demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The name of the MaxCompute compute quota used by the Livy server.
   * 
   * @example
   * spark_demo_quota
   */
  quotaNickName?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      name: 'name',
      projectName: 'projectName',
      quotaNickName: 'quotaNickName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      name: 'string',
      projectName: 'string',
      quotaNickName: 'string',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

