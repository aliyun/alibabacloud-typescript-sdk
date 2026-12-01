// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataSource } from "./DataSource";


export class QuotaCluster extends $dara.Model {
  /**
   * @remarks
   * The cluster type.
   * 
   * @example
   * RayCluster
   */
  clusterType?: string;
  /**
   * @remarks
   * The datasource config.
   */
  dataSources?: DataSource[];
  /**
   * @remarks
   * The service endpoints.
   * 
   * @example
   * {"key":"dlc16u8sndvcmu74-dashboard.cn-wulanchabu.aliyuncs.com"}
   */
  endpoints?: { [key: string]: string };
  /**
   * @remarks
   * The container image address.
   * 
   * @example
   * registry.cn-shanghai.aliyuncs.com/pai-training/kmeans:v1.0.0
   */
  image?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * Running
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      clusterType: 'ClusterType',
      dataSources: 'DataSources',
      endpoints: 'Endpoints',
      image: 'Image',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterType: 'string',
      dataSources: { 'type': 'array', 'itemType': DataSource },
      endpoints: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      image: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataSources)) {
      $dara.Model.validateArray(this.dataSources);
    }
    if(this.endpoints) {
      $dara.Model.validateMap(this.endpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

