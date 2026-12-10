// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySearchParametersRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the primary PolarDB cluster, which is used to locate the Search cluster associated with the current account. Before calling this operation, enable the Search feature in the console. You can check the status by using the SearchClusterStatus field returned by DescribeDBClusterAttribute. Usage notes: The cluster must have the Search feature enabled in the console. You can verify the status by checking the SearchClusterStatus field returned by DescribeDBClusterAttribute.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-xxxxxxxx
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The non-empty JSON object string. The keys are parameter names, and all values must be strings, such as 10% for percentages or 48 MB for capacities. You can only modify parameters that are visible and modifiable in the current version template. Dynamic parameters take effect upon persistence, and static parameters take effect after a restart by the task flow. A successful response only indicates that the task has been accepted.
   * 
   * This parameter is required.
   * 
   * @example
   * {"indices.memory.index_buffer_size":"10%","indices.memory.min_index_buffer_size":"48mb"}
   */
  parameters?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      parameters: 'Parameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      parameters: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

