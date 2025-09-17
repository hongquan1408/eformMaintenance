import { makeStyles } from '@fluentui/react-components';

const useStyles = makeStyles({

  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  margin0Panel: {
    marginLeft: '0px',
    marginRight: '0px',
  },
  paddingInput: { paddingBottom: '5px' },
  accord_header: {
    fontWeight: 'bold',
    fontSize: '14px',
    color: 'black',
    padding: '0px',
    marginLeft: '0px',
    paddingTop: '10px',

    '&  > button': {
      display: 'flex',
      alignItems: 'center',
      padding: 0,
    },
  },
});

export default useStyles;
