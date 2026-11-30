// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FlinkApiProxyRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the Flink REST API. For example, you can use /jobs/jobid/config to obtain the configuration information of the job corresponding to the job ID. For more information, see the [Flink community REST API documentation](https://nightlies.apache.org/flink/flink-docs-release-1.19/zh/docs/ops/rest_api/).
   * 
   * This parameter is required.
   */
  flinkApiPath?: string;
  /**
   * @remarks
   * The name of the namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the resource. If the resource type is jobs, use the job ID. If the resource type is sessionclusters, use the name of the session cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * 5a27a3aa-c5b9-4dc1-8c86-be57d2d6****
   */
  resourceId?: string;
  /**
   * @remarks
   * The type of the resource. Valid values:
   * <ul>
   * <li>
   * jobs
   * </li>
   * <li>
   * sessionclusters
   * </li>
   * </ul>
   * 
   * This parameter is required.
   * 
   * @example
   * jobs
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      flinkApiPath: 'flinkApiPath',
      namespace: 'namespace',
      resourceId: 'resourceId',
      resourceType: 'resourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flinkApiPath: 'string',
      namespace: 'string',
      resourceId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

