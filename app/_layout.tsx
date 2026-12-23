import type React from 'react';
import {useEffect, useState} from 'react';
import {Platform, useColorScheme} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {styled, css} from 'kstyled';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Stack, useRouter} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import {t} from '../src/STRINGS';
import RootProvider from '../src/components/providers';
import {
  AsyncStorageKey,
  COMPONENT_WIDTH,
  delayPressIn,
} from '../src/utils/constants';
import {CustomPressable, Icon, StatusBarBrightness, useCPK} from 'cpk-ui';

// The splash screen stays up until the theme and the fonts are ready.
SplashScreen.preventAutoHideAsync();

const Container = styled.View`
  flex: 1;
  align-self: stretch;
  background-color: ${({theme}) => theme.bg.paper};
`;

const Content = styled.View`
  align-self: center;
  width: 100%;
  flex: 1;
  max-width: ${COMPONENT_WIDTH + 'px'};
  background-color: ${({theme}) => theme.bg.basic};
`;

function Layout(): React.ReactElement {
  const {theme} = useCPK();
  const {back, replace} = useRouter();

  // CpkProvider mounts this once the fonts have loaded, or have failed and the
  // platform font takes over.
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <Container>
      <Content>
        <Stack
          screenOptions={({route, navigation}) => ({
            headerStyle: {backgroundColor: theme.bg.basic},
            headerTintColor: theme.text.label,
            headerTitleStyle: {
              fontWeight: 'bold',
              color: theme.text.basic,
            },
            // Left undefined rather than rendering nothing: iOS 26 draws its
            // round button behind whatever is given here, even when empty.
            // A screen opened from a link has nothing to go back to, so its
            // button leads home.
            headerLeft:
              navigation.canGoBack() || route.name !== 'index'
                ? ({canGoBack}) => (
                    <CustomPressable
                      accessibilityLabel={t('common.back')}
                      delayHoverIn={delayPressIn}
                      hitSlop={{top: 8, left: 8, right: 8, bottom: 8}}
                      onPress={() => (canGoBack ? back() : replace('/'))}
                      style={
                        Platform.OS === 'android'
                          ? css`
                              padding: 8px;
                              border-radius: 48px;
                              margin-left: -8px;
                            `
                          : css`
                              padding: 8px;
                              border-radius: 48px;
                            `
                      }
                    >
                      <Icon name="CaretLeft" size={24} />
                    </CustomPressable>
                  )
                : undefined,
          })}
        >
          {/* Note: Only modals are written here.  */}
        </Stack>
      </Content>
    </Container>
  );
}

export default function RootLayout(): React.ReactElement | null {
  const colorScheme = useColorScheme();
  const [localThemeType, setLocalThemeType] = useState<
    'light' | 'dark' | undefined
  >(undefined);

  useEffect(() => {
    const initializeThemeType = async (): Promise<void> => {
      const darkMode = await AsyncStorage.getItem(
        AsyncStorageKey.DarkMode,
      ).catch(() => null);

      const isDarkMode = !darkMode
        ? colorScheme === 'dark'
        : darkMode === 'true';

      setLocalThemeType(isDarkMode ? 'dark' : 'light');
    };

    initializeThemeType();
  }, [colorScheme]);

  if (!localThemeType) {
    return null;
  }

  return (
    <GestureHandlerRootView
      style={css`
        flex: 1;
      `}
    >
      <RootProvider initialThemeType={localThemeType}>
        <>
          <StatusBarBrightness />
          <Layout />
        </>
      </RootProvider>
    </GestureHandlerRootView>
  );
}
