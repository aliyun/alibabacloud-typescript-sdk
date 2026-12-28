// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEndpointConnectorsResponseBodyEndpointConnectors extends $dara.Model {
  /**
   * @remarks
   * The display alias of the endpoint connector.
   * 
   * @example
   * Demo model
   */
  alias?: string;
  /**
   * @remarks
   * The ID of the endpoint connector.
   * 
   * @example
   * connector-demo-001
   */
  connectorId?: string;
  /**
   * @remarks
   * The time when the endpoint connector was created.
   * 
   * @example
   * 1782816000
   */
  createdAt?: number;
  /**
   * @remarks
   * The configuration description of the endpoint connector.
   * 
   * @example
   * Model service connector for demonstration
   */
  description?: string;
  /**
   * @remarks
   * The service endpoint URL configured for the endpoint connector.
   * 
   * @example
   * https://model.example.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The configuration name of the endpoint connector. The name is unique within the same workspace and connector type.
   * 
   * @example
   * demo-model
   */
  name?: string;
  /**
   * @remarks
   * The extended configuration specific to the connector type. Each key represents a configuration item, and the value is a string. The actual properties depend on the connector configuration. The example shows the key-value structure of custom properties.
   * 
   * @example
   * {"model":"demo-model"}
   */
  properties?: { [key: string]: string };
  /**
   * @remarks
   * The connector type. Valid values: `model_service` (model service) and `agent_app` (agent application).
   * 
   * @example
   * model_service
   */
  type?: string;
  /**
   * @remarks
   * The time when the endpoint connector was updated.
   * 
   * @example
   * 1782816600
   */
  updatedAt?: number;
  /**
   * @remarks
   * The name of the workspace to which the endpoint connector belongs.
   * 
   * @example
   * demo-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      connectorId: 'connectorId',
      createdAt: 'createdAt',
      description: 'description',
      endpoint: 'endpoint',
      name: 'name',
      properties: 'properties',
      type: 'type',
      updatedAt: 'updatedAt',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      connectorId: 'string',
      createdAt: 'number',
      description: 'string',
      endpoint: 'string',
      name: 'string',
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      type: 'string',
      updatedAt: 'number',
      workspace: 'string',
    };
  }

  validate() {
    if(this.properties) {
      $dara.Model.validateMap(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListEndpointConnectorsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of endpoint connectors returned in the current query.
   */
  endpointConnectors?: ListEndpointConnectorsResponseBodyEndpointConnectors[];
  /**
   * @remarks
   * The maximum number of items returned per page during paging in the current paged query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. The value is a string. To retrieve the next page, pass the nextToken returned in the current response to the next request.
   * 
   * @example
   * c2FtcGxlLXBhZ2UtMw==
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7D21C4A9-6BE3-4E50-92D8-157AC6B034FE
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of endpoint connectors that meet the query conditions.
   * 
   * @example
   * 25
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      endpointConnectors: 'endpointConnectors',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointConnectors: { 'type': 'array', 'itemType': ListEndpointConnectorsResponseBodyEndpointConnectors },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.endpointConnectors)) {
      $dara.Model.validateArray(this.endpointConnectors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

