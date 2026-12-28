"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMcpRequest = exports.CreateMcpRequestBody = exports.CreateMcpRequestBodyVirtualConfig = exports.CreateMcpRequestBodyVirtualConfigSources = exports.CreateMcpRequestBodyVirtualConfigSourcesTools = exports.CreateMcpRequestBodyHeaderPassthrough = exports.CreateMcpRequestBodyDeploymentConfig = exports.CreateMcpRequestBodyDeploymentConfigRuntimeConfiguration = exports.CreateMcpRequestBodyDeploymentConfigProxyConfiguration = exports.CreateMcpRequestBodyDeploymentConfigParameterTransformConfiguration = exports.CreateMcpRequestBodyDeploymentConfigOssMountConfiguration = exports.CreateMcpRequestBodyDeploymentConfigOssMountConfigurationMountPoints = exports.CreateMcpRequestBodyDeploymentConfigNetworkConfiguration = exports.CreateMcpRequestBodyDeploymentConfigNasConfiguration = exports.CreateMcpRequestBodyDeploymentConfigNasConfigurationMountPoints = exports.CreateMcpRequestBodyDeploymentConfigMcpConfiguration = exports.CreateMcpRequestBodyDeploymentConfigLogConfiguration = exports.CreateMcpRequestBodyDeploymentConfigHookConfiguration = exports.CreateMcpRequestBodyDeploymentConfigHookConfigurationHooks = exports.CreateMcpRequestBodyDeploymentConfigContainerConfiguration = exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfig = exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig = exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigCertConfig = exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigAuthConfig = exports.CreateMcpRequestBodyDeploymentConfigCodeConfiguration = exports.CreateMcpRequestBodyDeploymentConfigAgentIdentityConfiguration = exports.CreateMcpRequestBodyDeploymentConfigAccessControl = exports.CreateMcpRequestBodyAuth = exports.CreateMcpRequestBodyAuthHttpToMcp = exports.CreateMcpRequestBodyAuthDirectProxy = exports.CreateMcpRequestBodyAuthCodePackage = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class CreateMcpRequestBodyAuthCodePackage extends $dara.Model {
    static names() {
        return {
            apiKey: 'apiKey',
            headerName: 'headerName',
        };
    }
    static types() {
        return {
            apiKey: 'string',
            headerName: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyAuthCodePackage = CreateMcpRequestBodyAuthCodePackage;
class CreateMcpRequestBodyAuthDirectProxy extends $dara.Model {
    static names() {
        return {
            name: 'name',
            value: 'value',
        };
    }
    static types() {
        return {
            name: 'string',
            value: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyAuthDirectProxy = CreateMcpRequestBodyAuthDirectProxy;
class CreateMcpRequestBodyAuthHttpToMcp extends $dara.Model {
    static names() {
        return {
            credential: 'credential',
            id: 'id',
            name: 'name',
            position: 'position',
            type: 'type',
        };
    }
    static types() {
        return {
            credential: 'string',
            id: 'string',
            name: 'string',
            position: 'string',
            type: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyAuthHttpToMcp = CreateMcpRequestBodyAuthHttpToMcp;
class CreateMcpRequestBodyAuth extends $dara.Model {
    static names() {
        return {
            authenticationType: 'authenticationType',
            codePackage: 'codePackage',
            directProxy: 'directProxy',
            enabled: 'enabled',
            httpToMcp: 'httpToMcp',
            oauth2CredentialId: 'oauth2CredentialId',
        };
    }
    static types() {
        return {
            authenticationType: 'string',
            codePackage: CreateMcpRequestBodyAuthCodePackage,
            directProxy: CreateMcpRequestBodyAuthDirectProxy,
            enabled: 'boolean',
            httpToMcp: { 'type': 'array', 'itemType': CreateMcpRequestBodyAuthHttpToMcp },
            oauth2CredentialId: 'string',
        };
    }
    validate() {
        if (this.codePackage && typeof this.codePackage.validate === 'function') {
            this.codePackage.validate();
        }
        if (this.directProxy && typeof this.directProxy.validate === 'function') {
            this.directProxy.validate();
        }
        if (Array.isArray(this.httpToMcp)) {
            $dara.Model.validateArray(this.httpToMcp);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyAuth = CreateMcpRequestBodyAuth;
class CreateMcpRequestBodyDeploymentConfigAccessControl extends $dara.Model {
    static names() {
        return {
            credentialId: 'credentialId',
            enabled: 'enabled',
            mode: 'mode',
        };
    }
    static types() {
        return {
            credentialId: 'string',
            enabled: 'boolean',
            mode: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigAccessControl = CreateMcpRequestBodyDeploymentConfigAccessControl;
class CreateMcpRequestBodyDeploymentConfigAgentIdentityConfiguration extends $dara.Model {
    static names() {
        return {
            authorizationEnabled: 'authorizationEnabled',
            credentialProviderArn: 'credentialProviderArn',
            credentialProviderType: 'credentialProviderType',
            enabled: 'enabled',
        };
    }
    static types() {
        return {
            authorizationEnabled: 'boolean',
            credentialProviderArn: 'string',
            credentialProviderType: 'string',
            enabled: 'boolean',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigAgentIdentityConfiguration = CreateMcpRequestBodyDeploymentConfigAgentIdentityConfiguration;
class CreateMcpRequestBodyDeploymentConfigCodeConfiguration extends $dara.Model {
    static names() {
        return {
            codePackageToken: 'codePackageToken',
            codePackageUrl: 'codePackageUrl',
            command: 'command',
            language: 'language',
            ossBucketName: 'ossBucketName',
            ossObjectName: 'ossObjectName',
        };
    }
    static types() {
        return {
            codePackageToken: 'string',
            codePackageUrl: 'string',
            command: { 'type': 'array', 'itemType': 'string' },
            language: 'string',
            ossBucketName: 'string',
            ossObjectName: 'string',
        };
    }
    validate() {
        if (Array.isArray(this.command)) {
            $dara.Model.validateArray(this.command);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigCodeConfiguration = CreateMcpRequestBodyDeploymentConfigCodeConfiguration;
class CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigAuthConfig extends $dara.Model {
    static names() {
        return {
            password: 'password',
            userName: 'userName',
        };
    }
    static types() {
        return {
            password: 'string',
            userName: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigAuthConfig = CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigAuthConfig;
class CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigCertConfig extends $dara.Model {
    static names() {
        return {
            insecure: 'insecure',
            rootCaCertBase64: 'rootCaCertBase64',
        };
    }
    static types() {
        return {
            insecure: 'boolean',
            rootCaCertBase64: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigCertConfig = CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigCertConfig;
class CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig extends $dara.Model {
    static names() {
        return {
            securityGroupId: 'securityGroupId',
            vSwitchId: 'vSwitchId',
            vpcId: 'vpcId',
        };
    }
    static types() {
        return {
            securityGroupId: 'string',
            vSwitchId: 'string',
            vpcId: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig = CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig;
class CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfig extends $dara.Model {
    static names() {
        return {
            authConfig: 'authConfig',
            certConfig: 'certConfig',
            networkConfig: 'networkConfig',
        };
    }
    static types() {
        return {
            authConfig: CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigAuthConfig,
            certConfig: CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigCertConfig,
            networkConfig: CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfigNetworkConfig,
        };
    }
    validate() {
        if (this.authConfig && typeof this.authConfig.validate === 'function') {
            this.authConfig.validate();
        }
        if (this.certConfig && typeof this.certConfig.validate === 'function') {
            this.certConfig.validate();
        }
        if (this.networkConfig && typeof this.networkConfig.validate === 'function') {
            this.networkConfig.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfig = CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfig;
class CreateMcpRequestBodyDeploymentConfigContainerConfiguration extends $dara.Model {
    static names() {
        return {
            acrInstanceId: 'acrInstanceId',
            command: 'command',
            entrypoint: 'entrypoint',
            image: 'image',
            imageRegistryType: 'imageRegistryType',
            mcpRuntimeMode: 'mcpRuntimeMode',
            registryConfig: 'registryConfig',
            sourceType: 'sourceType',
        };
    }
    static types() {
        return {
            acrInstanceId: 'string',
            command: { 'type': 'array', 'itemType': 'string' },
            entrypoint: { 'type': 'array', 'itemType': 'string' },
            image: 'string',
            imageRegistryType: 'string',
            mcpRuntimeMode: 'string',
            registryConfig: CreateMcpRequestBodyDeploymentConfigContainerConfigurationRegistryConfig,
            sourceType: 'string',
        };
    }
    validate() {
        if (Array.isArray(this.command)) {
            $dara.Model.validateArray(this.command);
        }
        if (Array.isArray(this.entrypoint)) {
            $dara.Model.validateArray(this.entrypoint);
        }
        if (this.registryConfig && typeof this.registryConfig.validate === 'function') {
            this.registryConfig.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigContainerConfiguration = CreateMcpRequestBodyDeploymentConfigContainerConfiguration;
class CreateMcpRequestBodyDeploymentConfigHookConfigurationHooks extends $dara.Model {
    static names() {
        return {
            apiVersion: 'apiVersion',
            description: 'description',
            enabled: 'enabled',
            event: 'event',
            headers: 'headers',
            timeout: 'timeout',
            url: 'url',
        };
    }
    static types() {
        return {
            apiVersion: 'string',
            description: 'string',
            enabled: 'boolean',
            event: 'string',
            headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            timeout: 'number',
            url: 'string',
        };
    }
    validate() {
        if (this.headers) {
            $dara.Model.validateMap(this.headers);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigHookConfigurationHooks = CreateMcpRequestBodyDeploymentConfigHookConfigurationHooks;
class CreateMcpRequestBodyDeploymentConfigHookConfiguration extends $dara.Model {
    static names() {
        return {
            hooks: 'hooks',
        };
    }
    static types() {
        return {
            hooks: { 'type': 'array', 'itemType': CreateMcpRequestBodyDeploymentConfigHookConfigurationHooks },
        };
    }
    validate() {
        if (Array.isArray(this.hooks)) {
            $dara.Model.validateArray(this.hooks);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigHookConfiguration = CreateMcpRequestBodyDeploymentConfigHookConfiguration;
class CreateMcpRequestBodyDeploymentConfigLogConfiguration extends $dara.Model {
    static names() {
        return {
            enableInstanceMetrics: 'enableInstanceMetrics',
            enableRequestMetrics: 'enableRequestMetrics',
            logBeginRule: 'logBeginRule',
            logstore: 'logstore',
            project: 'project',
        };
    }
    static types() {
        return {
            enableInstanceMetrics: 'boolean',
            enableRequestMetrics: 'boolean',
            logBeginRule: 'string',
            logstore: 'string',
            project: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigLogConfiguration = CreateMcpRequestBodyDeploymentConfigLogConfiguration;
class CreateMcpRequestBodyDeploymentConfigMcpConfiguration extends $dara.Model {
    static names() {
        return {
            endpointPath: 'endpointPath',
            sessionConcurrencyPerInstance: 'sessionConcurrencyPerInstance',
            sessionIdleTimeoutSeconds: 'sessionIdleTimeoutSeconds',
            sessionMaxLifetimeSeconds: 'sessionMaxLifetimeSeconds',
            sessionMode: 'sessionMode',
        };
    }
    static types() {
        return {
            endpointPath: 'string',
            sessionConcurrencyPerInstance: 'number',
            sessionIdleTimeoutSeconds: 'number',
            sessionMaxLifetimeSeconds: 'number',
            sessionMode: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigMcpConfiguration = CreateMcpRequestBodyDeploymentConfigMcpConfiguration;
class CreateMcpRequestBodyDeploymentConfigNasConfigurationMountPoints extends $dara.Model {
    static names() {
        return {
            enableTls: 'enableTls',
            mountDir: 'mountDir',
            serverAddr: 'serverAddr',
        };
    }
    static types() {
        return {
            enableTls: 'boolean',
            mountDir: 'string',
            serverAddr: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigNasConfigurationMountPoints = CreateMcpRequestBodyDeploymentConfigNasConfigurationMountPoints;
class CreateMcpRequestBodyDeploymentConfigNasConfiguration extends $dara.Model {
    static names() {
        return {
            groupId: 'groupId',
            mountPoints: 'mountPoints',
            userId: 'userId',
        };
    }
    static types() {
        return {
            groupId: 'number',
            mountPoints: { 'type': 'array', 'itemType': CreateMcpRequestBodyDeploymentConfigNasConfigurationMountPoints },
            userId: 'number',
        };
    }
    validate() {
        if (Array.isArray(this.mountPoints)) {
            $dara.Model.validateArray(this.mountPoints);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigNasConfiguration = CreateMcpRequestBodyDeploymentConfigNasConfiguration;
class CreateMcpRequestBodyDeploymentConfigNetworkConfiguration extends $dara.Model {
    static names() {
        return {
            networkMode: 'networkMode',
            securityGroupId: 'securityGroupId',
            vSwitchIds: 'vSwitchIds',
            vpcId: 'vpcId',
        };
    }
    static types() {
        return {
            networkMode: 'string',
            securityGroupId: 'string',
            vSwitchIds: { 'type': 'array', 'itemType': 'string' },
            vpcId: 'string',
        };
    }
    validate() {
        if (Array.isArray(this.vSwitchIds)) {
            $dara.Model.validateArray(this.vSwitchIds);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigNetworkConfiguration = CreateMcpRequestBodyDeploymentConfigNetworkConfiguration;
class CreateMcpRequestBodyDeploymentConfigOssMountConfigurationMountPoints extends $dara.Model {
    static names() {
        return {
            bucketName: 'bucketName',
            bucketPath: 'bucketPath',
            endpoint: 'endpoint',
            mountDir: 'mountDir',
            readOnly: 'readOnly',
        };
    }
    static types() {
        return {
            bucketName: 'string',
            bucketPath: 'string',
            endpoint: 'string',
            mountDir: 'string',
            readOnly: 'boolean',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigOssMountConfigurationMountPoints = CreateMcpRequestBodyDeploymentConfigOssMountConfigurationMountPoints;
class CreateMcpRequestBodyDeploymentConfigOssMountConfiguration extends $dara.Model {
    static names() {
        return {
            mountPoints: 'mountPoints',
        };
    }
    static types() {
        return {
            mountPoints: { 'type': 'array', 'itemType': CreateMcpRequestBodyDeploymentConfigOssMountConfigurationMountPoints },
        };
    }
    validate() {
        if (Array.isArray(this.mountPoints)) {
            $dara.Model.validateArray(this.mountPoints);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigOssMountConfiguration = CreateMcpRequestBodyDeploymentConfigOssMountConfiguration;
class CreateMcpRequestBodyDeploymentConfigParameterTransformConfiguration extends $dara.Model {
    static names() {
        return {
            enabled: 'enabled',
            ruleSetId: 'ruleSetId',
            version: 'version',
        };
    }
    static types() {
        return {
            enabled: 'boolean',
            ruleSetId: 'string',
            version: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigParameterTransformConfiguration = CreateMcpRequestBodyDeploymentConfigParameterTransformConfiguration;
class CreateMcpRequestBodyDeploymentConfigProxyConfiguration extends $dara.Model {
    static names() {
        return {
            enabled: 'enabled',
        };
    }
    static types() {
        return {
            enabled: 'boolean',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigProxyConfiguration = CreateMcpRequestBodyDeploymentConfigProxyConfiguration;
class CreateMcpRequestBodyDeploymentConfigRuntimeConfiguration extends $dara.Model {
    static names() {
        return {
            cpu: 'cpu',
            diskSize: 'diskSize',
            environmentVariables: 'environmentVariables',
            executionRoleArn: 'executionRoleArn',
            instanceConcurrency: 'instanceConcurrency',
            memory: 'memory',
            port: 'port',
            timeout: 'timeout',
        };
    }
    static types() {
        return {
            cpu: 'number',
            diskSize: 'number',
            environmentVariables: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
            executionRoleArn: 'string',
            instanceConcurrency: 'number',
            memory: 'number',
            port: 'number',
            timeout: 'number',
        };
    }
    validate() {
        if (this.environmentVariables) {
            $dara.Model.validateMap(this.environmentVariables);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfigRuntimeConfiguration = CreateMcpRequestBodyDeploymentConfigRuntimeConfiguration;
class CreateMcpRequestBodyDeploymentConfig extends $dara.Model {
    static names() {
        return {
            accessControl: 'accessControl',
            agentIdentityConfiguration: 'agentIdentityConfiguration',
            artifactType: 'artifactType',
            codeConfiguration: 'codeConfiguration',
            containerConfiguration: 'containerConfiguration',
            hookConfiguration: 'hookConfiguration',
            logConfiguration: 'logConfiguration',
            mcpConfiguration: 'mcpConfiguration',
            nasConfiguration: 'nasConfiguration',
            networkConfiguration: 'networkConfiguration',
            ossMountConfiguration: 'ossMountConfiguration',
            parameterTransformConfiguration: 'parameterTransformConfiguration',
            proxyConfiguration: 'proxyConfiguration',
            runtimeConfiguration: 'runtimeConfiguration',
        };
    }
    static types() {
        return {
            accessControl: CreateMcpRequestBodyDeploymentConfigAccessControl,
            agentIdentityConfiguration: CreateMcpRequestBodyDeploymentConfigAgentIdentityConfiguration,
            artifactType: 'string',
            codeConfiguration: CreateMcpRequestBodyDeploymentConfigCodeConfiguration,
            containerConfiguration: CreateMcpRequestBodyDeploymentConfigContainerConfiguration,
            hookConfiguration: CreateMcpRequestBodyDeploymentConfigHookConfiguration,
            logConfiguration: CreateMcpRequestBodyDeploymentConfigLogConfiguration,
            mcpConfiguration: CreateMcpRequestBodyDeploymentConfigMcpConfiguration,
            nasConfiguration: CreateMcpRequestBodyDeploymentConfigNasConfiguration,
            networkConfiguration: CreateMcpRequestBodyDeploymentConfigNetworkConfiguration,
            ossMountConfiguration: CreateMcpRequestBodyDeploymentConfigOssMountConfiguration,
            parameterTransformConfiguration: CreateMcpRequestBodyDeploymentConfigParameterTransformConfiguration,
            proxyConfiguration: CreateMcpRequestBodyDeploymentConfigProxyConfiguration,
            runtimeConfiguration: CreateMcpRequestBodyDeploymentConfigRuntimeConfiguration,
        };
    }
    validate() {
        if (this.accessControl && typeof this.accessControl.validate === 'function') {
            this.accessControl.validate();
        }
        if (this.agentIdentityConfiguration && typeof this.agentIdentityConfiguration.validate === 'function') {
            this.agentIdentityConfiguration.validate();
        }
        if (this.codeConfiguration && typeof this.codeConfiguration.validate === 'function') {
            this.codeConfiguration.validate();
        }
        if (this.containerConfiguration && typeof this.containerConfiguration.validate === 'function') {
            this.containerConfiguration.validate();
        }
        if (this.hookConfiguration && typeof this.hookConfiguration.validate === 'function') {
            this.hookConfiguration.validate();
        }
        if (this.logConfiguration && typeof this.logConfiguration.validate === 'function') {
            this.logConfiguration.validate();
        }
        if (this.mcpConfiguration && typeof this.mcpConfiguration.validate === 'function') {
            this.mcpConfiguration.validate();
        }
        if (this.nasConfiguration && typeof this.nasConfiguration.validate === 'function') {
            this.nasConfiguration.validate();
        }
        if (this.networkConfiguration && typeof this.networkConfiguration.validate === 'function') {
            this.networkConfiguration.validate();
        }
        if (this.ossMountConfiguration && typeof this.ossMountConfiguration.validate === 'function') {
            this.ossMountConfiguration.validate();
        }
        if (this.parameterTransformConfiguration && typeof this.parameterTransformConfiguration.validate === 'function') {
            this.parameterTransformConfiguration.validate();
        }
        if (this.proxyConfiguration && typeof this.proxyConfiguration.validate === 'function') {
            this.proxyConfiguration.validate();
        }
        if (this.runtimeConfiguration && typeof this.runtimeConfiguration.validate === 'function') {
            this.runtimeConfiguration.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyDeploymentConfig = CreateMcpRequestBodyDeploymentConfig;
class CreateMcpRequestBodyHeaderPassthrough extends $dara.Model {
    static names() {
        return {
            enabled: 'enabled',
            headerNames: 'headerNames',
        };
    }
    static types() {
        return {
            enabled: 'boolean',
            headerNames: { 'type': 'array', 'itemType': 'string' },
        };
    }
    validate() {
        if (Array.isArray(this.headerNames)) {
            $dara.Model.validateArray(this.headerNames);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyHeaderPassthrough = CreateMcpRequestBodyHeaderPassthrough;
class CreateMcpRequestBodyVirtualConfigSourcesTools extends $dara.Model {
    static names() {
        return {
            expectedDigest: 'expectedDigest',
            name: 'name',
        };
    }
    static types() {
        return {
            expectedDigest: 'string',
            name: 'string',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyVirtualConfigSourcesTools = CreateMcpRequestBodyVirtualConfigSourcesTools;
class CreateMcpRequestBodyVirtualConfigSources extends $dara.Model {
    static names() {
        return {
            mcpServerId: 'mcpServerId',
            tools: 'tools',
        };
    }
    static types() {
        return {
            mcpServerId: 'string',
            tools: { 'type': 'array', 'itemType': CreateMcpRequestBodyVirtualConfigSourcesTools },
        };
    }
    validate() {
        if (Array.isArray(this.tools)) {
            $dara.Model.validateArray(this.tools);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyVirtualConfigSources = CreateMcpRequestBodyVirtualConfigSources;
class CreateMcpRequestBodyVirtualConfig extends $dara.Model {
    static names() {
        return {
            sources: 'sources',
        };
    }
    static types() {
        return {
            sources: { 'type': 'array', 'itemType': CreateMcpRequestBodyVirtualConfigSources },
        };
    }
    validate() {
        if (Array.isArray(this.sources)) {
            $dara.Model.validateArray(this.sources);
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBodyVirtualConfig = CreateMcpRequestBodyVirtualConfig;
class CreateMcpRequestBody extends $dara.Model {
    static names() {
        return {
            addresses: 'addresses',
            auth: 'auth',
            backendMcpProtocol: 'backendMcpProtocol',
            customTags: 'customTags',
            deploymentConfig: 'deploymentConfig',
            description: 'description',
            headerPassthrough: 'headerPassthrough',
            name: 'name',
            originProtocolVersion: 'originProtocolVersion',
            permissionMode: 'permissionMode',
            protocol: 'protocol',
            swaggerConfig: 'swaggerConfig',
            type: 'type',
            virtualConfig: 'virtualConfig',
        };
    }
    static types() {
        return {
            addresses: { 'type': 'array', 'itemType': 'string' },
            auth: CreateMcpRequestBodyAuth,
            backendMcpProtocol: 'string',
            customTags: { 'type': 'array', 'itemType': 'string' },
            deploymentConfig: CreateMcpRequestBodyDeploymentConfig,
            description: 'string',
            headerPassthrough: CreateMcpRequestBodyHeaderPassthrough,
            name: 'string',
            originProtocolVersion: 'string',
            permissionMode: 'string',
            protocol: 'string',
            swaggerConfig: 'string',
            type: 'string',
            virtualConfig: CreateMcpRequestBodyVirtualConfig,
        };
    }
    validate() {
        if (Array.isArray(this.addresses)) {
            $dara.Model.validateArray(this.addresses);
        }
        if (this.auth && typeof this.auth.validate === 'function') {
            this.auth.validate();
        }
        if (Array.isArray(this.customTags)) {
            $dara.Model.validateArray(this.customTags);
        }
        if (this.deploymentConfig && typeof this.deploymentConfig.validate === 'function') {
            this.deploymentConfig.validate();
        }
        if (this.headerPassthrough && typeof this.headerPassthrough.validate === 'function') {
            this.headerPassthrough.validate();
        }
        if (this.virtualConfig && typeof this.virtualConfig.validate === 'function') {
            this.virtualConfig.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequestBody = CreateMcpRequestBody;
class CreateMcpRequest extends $dara.Model {
    static names() {
        return {
            body: 'body',
            clientToken: 'clientToken',
        };
    }
    static types() {
        return {
            body: CreateMcpRequestBody,
            clientToken: 'string',
        };
    }
    validate() {
        if (this.body && typeof this.body.validate === 'function') {
            this.body.validate();
        }
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateMcpRequest = CreateMcpRequest;
//# sourceMappingURL=CreateMcpRequest.js.map