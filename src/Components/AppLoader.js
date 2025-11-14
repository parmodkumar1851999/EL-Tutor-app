import React, {PureComponent} from 'react';
import {View, StyleSheet, Modal, ActivityIndicator} from 'react-native';
import colors from '../styles/colors';

export class AppLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: false,
    };
  }

  showLoader = isLoading => {
    this.setState({isLoading});
  };

  render() {
    const {isLoading} = this.state;
    // const { isVisible, onRequestClose } = this.props
    return (
      <Modal
        animationType={'fade'}
        visible={isLoading}
        transparent
        >
        <View style={styles.container}>
          <View style={styles.loader}>
            <ActivityIndicator size={'large'} color={colors.greenColor} />
          </View>
        </View>
      </Modal>
    );
  }
}

export default AppLoader;

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  loader: {
    // height: 100,
    // width: 100,
    // borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#fff',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
});
