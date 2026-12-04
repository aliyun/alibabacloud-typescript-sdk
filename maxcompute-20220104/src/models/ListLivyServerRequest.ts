// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLivyServerRequest extends $dara.Model {
  /**
   * @remarks
   * The image type used to filter Livy servers. Valid values: 7u and 8u.
   * 
   * @example
   * 8u
   */
  imageType?: string;
  /**
   * @remarks
   * The configuration used to filter Livy servers. Pass a JSON object string where both keys and values are strings. The system performs an exact match based on the complete configuration. The order of keys does not affect the result.
   * 
   * @example
   * {"livy.server.spark.total.capacity":"50"}
   */
  livyConfig?: string;
  /**
   * @remarks
   * The name of the MaxCompute project used to filter Livy servers. The system performs an exact match based on the project name.
   * 
   * @example
   * spark_demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The name of the MaxCompute compute quota used to filter Livy servers. The system performs an exact match based on the quota name.
   * 
   * @example
   * spark_demo_quota
   */
  quotaNickName?: string;
  /**
   * @remarks
   * The status used to filter Livy servers. Valid values: Waiting, Starting, Running, Restarting, Terminating, Terminated, and Failed. If you do not specify this parameter, the results are not filtered by status.
   * 
   * @example
   * Running
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      imageType: 'imageType',
      livyConfig: 'livyConfig',
      projectName: 'projectName',
      quotaNickName: 'quotaNickName',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageType: 'string',
      livyConfig: 'string',
      projectName: 'string',
      quotaNickName: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

