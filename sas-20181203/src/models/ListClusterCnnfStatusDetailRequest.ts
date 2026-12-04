// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListClusterCnnfStatusDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The list of cluster IDs. Note: This parameter is actually required. If it is not provided, the API returns an HTTP 400 error (Code: -101, Message: missing clusterIds).
   */
  clusterIds?: string[];
  static names(): { [key: string]: string } {
    return {
      clusterIds: 'ClusterIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.clusterIds)) {
      $dara.Model.validateArray(this.clusterIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

