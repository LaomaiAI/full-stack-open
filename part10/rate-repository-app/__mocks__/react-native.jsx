// Minimal host-element stand-ins so Jest can render components without a device/emulator.
export const View = ({ children, testID, style: _style, ...props }) => <div data-testid={testID} {...props}>{children}</div>;
export const Text = ({ children, testID, style: _style, ...props }) => <span data-testid={testID} {...props}>{children}</span>;
export const Image = ({ source, style: _style }) => <img alt="" src={source?.uri} />;
export const ScrollView = ({ children }) => <div>{children}</div>;
export const Pressable = ({ children, onPress, testID, style: _style }) => (
  <button type="button" data-testid={testID} onClick={onPress}>{children}</button>);
export const TextInput = ({ value, onChangeText, onBlur, placeholder, testID, secureTextEntry, style: _style, placeholderTextColor: _c, autoCapitalize: _a, keyboardType: _k, multiline: _m }) => (
  <input data-testid={testID} placeholder={placeholder} value={value ?? ''} type={secureTextEntry ? 'password' : 'text'}
    onChange={(e) => onChangeText && onChangeText(e.target.value)} onBlur={onBlur} />);
export const FlatList = ({ data, renderItem, keyExtractor, ListHeaderComponent }) => (
  <div>
    {ListHeaderComponent ? (typeof ListHeaderComponent === 'function' ? <ListHeaderComponent /> : ListHeaderComponent) : null}
    {(data ?? []).map((item, index) => <div key={keyExtractor ? keyExtractor(item) : index}>{renderItem({ item })}</div>)}
  </div>);
export const StyleSheet = { create: (styles) => styles };
export const Platform = { OS: 'ios', select: (options) => options.ios ?? options.default };
export const Linking = { openURL: async () => {} };
export const Alert = { alert: () => {} };
