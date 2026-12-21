// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIntegrationPolicyResourcesResponseBodyResourcesMetadata extends $dara.Model {
  /**
   * @remarks
   * The annotations.
   * 
   * @example
   * {"prometheus.io/path":"/metrics"}
   */
  annotations?: { [key: string]: string };
  /**
   * @remarks
   * The labels of the resource.
   * 
   * @example
   * {"app":"cms-exporter"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The name of the resource.
   * 
   * @example
   * mysql-exporter
   */
  name?: string;
  /**
   * @remarks
   * The namespace of the resource.
   * 
   * @example
   * arms-prom
   */
  namespace?: string;
  static names(): { [key: string]: string } {
    return {
      annotations: 'annotations',
      labels: 'labels',
      name: 'name',
      namespace: 'namespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotations: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      name: 'string',
      namespace: 'string',
    };
  }

  validate() {
    if(this.annotations) {
      $dara.Model.validateMap(this.annotations);
    }
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIntegrationPolicyResourcesResponseBodyResources extends $dara.Model {
  /**
   * @remarks
   * The API version.
   * 
   * @example
   * v1
   */
  apiVersion?: string;
  /**
   * @remarks
   * The name of the current resource. This field is read-only.
   * 
   * @example
   * Pod
   */
  kind?: string;
  /**
   * @remarks
   * The resource metadata.
   */
  metadata?: ListIntegrationPolicyResourcesResponseBodyResourcesMetadata;
  /**
   * @remarks
   * The resource specification.
   * 
   * @example
   * xxxx
   */
  spec?: any;
  /**
   * @remarks
   * The resource status.
   * 
   * @example
   * xxx
   */
  status?: any;
  static names(): { [key: string]: string } {
    return {
      apiVersion: 'apiVersion',
      kind: 'kind',
      metadata: 'metadata',
      spec: 'spec',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiVersion: 'string',
      kind: 'string',
      metadata: ListIntegrationPolicyResourcesResponseBodyResourcesMetadata,
      spec: 'any',
      status: 'any',
    };
  }

  validate() {
    if(this.metadata && typeof (this.metadata as any).validate === 'function') {
      (this.metadata as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIntegrationPolicyResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * CD8BA7D6-995D-578D-9941-78B0FECD14B5
   */
  requestId?: string;
  /**
   * @remarks
   * The resource information.
   */
  resources?: ListIntegrationPolicyResourcesResponseBodyResources[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      resources: 'resources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      resources: { 'type': 'array', 'itemType': ListIntegrationPolicyResourcesResponseBodyResources },
    };
  }

  validate() {
    if(Array.isArray(this.resources)) {
      $dara.Model.validateArray(this.resources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

