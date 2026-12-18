// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProfileSpecModulesParams extends $dara.Model {
  /**
   * @remarks
   * The name of the module parameter. Parameter names must be unique within the same module.
   * 
   * This parameter is required.
   * 
   * @example
   * backend
   */
  key?: string;
  /**
   * @remarks
   * The value of the module parameter, specified as a string based on the parameter name. For backend, valid values are NonCupti and CuptiCoolBPF. Default value: NonCupti. For cudaGraphEnabled, valid values are true and false. Default value: false. If this parameter is set to true, you must specify CuptiCoolBPF for backend. For samplingFrequency, valid values are integers from 1 to 1000, and the Hz suffix is supported. Default value: 100. For samplingProbability, valid values are integers from 0 to 100. Default value: 10. This parameter is used only for the NonCupti backend.
   * 
   * This parameter is required.
   * 
   * @example
   * NonCupti
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ProfileSpecModules extends $dara.Model {
  /**
   * @remarks
   * The name of the collection module. Valid values: gpucuda-metric, cpu-stack, and gpu-kernel. GpuKernel is an alias for gpu-kernel.
   * 
   * This parameter is required.
   * 
   * @example
   * gpu-kernel
   */
  name?: string;
  /**
   * @remarks
   * The parameters for the gpu-kernel module.
   */
  params?: ProfileSpecModulesParams[];
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      params: { 'type': 'array', 'itemType': ProfileSpecModulesParams },
    };
  }

  validate() {
    if(Array.isArray(this.params)) {
      $dara.Model.validateArray(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ProfileSpec extends $dara.Model {
  /**
   * @remarks
   * The collection modules. Default value: cpu-stack and gpu-kernel. Module names are case-sensitive and must be unique within the same request. If gpu-kernel is not specified, CMS adds the default gpu-kernel configuration.
   */
  modules?: ProfileSpecModules[];
  /**
   * @remarks
   * The continuous capture window, in seconds. Valid values: 5 to 300. Default value: 30.
   * 
   * @example
   * 30
   */
  windowSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      modules: 'Modules',
      windowSeconds: 'WindowSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modules: { 'type': 'array', 'itemType': ProfileSpecModules },
      windowSeconds: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.modules)) {
      $dara.Model.validateArray(this.modules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

