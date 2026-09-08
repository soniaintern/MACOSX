import { useCallback, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { toJpeg } from 'html-to-image'
import {
  Autocomplete,
  Box,
  Button,
  Grid,
  MenuItem,
  Skeleton,
  TextField,
  Typography,
  useTheme
} from "@mui/material"
import './App.css'
import FrontiresLogo from "./assets/Frontiers Logo.jpg";
import Eternity from "./assets/Eternity Forwarder Logo.jpg";
import D2F from "./assets/D2f logo.jpg";
import Trumart from "./assets/trumart.jpg";
import Venture from "./assets/venture.jpg";

const COMPANIES = [
  {
    name: 'Frontier Agrotech Private Limited',
    logoUrl: FrontiresLogo
  },
  {
    name: 'Frontier Agencies Private Limited',
    logoUrl: FrontiresLogo
  },
  {
    name: 'D2F Services Private Limited',
    logoUrl: D2F
  },
  {
    name: 'Trumart Ecom Private Limited',
    logoUrl: Trumart
  },
  {
    name: 'FCC AgChem Services LLP',
    logoUrl: FrontiresLogo
  },
  {
    name: 'Eternity Forwarders Private Limited',
    logoUrl: Eternity
  },
  {
    name: 'Frontier Pest Controls Limited',
    logoUrl: FrontiresLogo
  },
  {
    name: 'Frontier Ventures Private Limited',
    logoUrl: Venture
  }
]

interface Details {
  logo: any
  companyName: string
  empName: string
  empCode: string
  gender: string
  bloodGroup: string
  designation: string
  department: string
  location: string
  userImage: string
  localAddress: string
}

function IdCardGenerator() {

  const theme = useTheme()

  const idCard = useRef<HTMLDivElement>(null)

  const [downloading, setDownloading] = useState<boolean>(false)
  const [details, setDetails] = useState<Details>({} as Details)

  const downloadIdCard = useCallback(() => {

    setDownloading(true)
    if (idCard.current === null) {
      setDownloading(false)
      return
    }
    toJpeg(idCard.current, { quality: 1, cacheBust: false, })
      .then(function (dataUrl) {
        var link = document.createElement('a');
        link.download = `${details?.empCode}-${details?.empName}.jpeg`;
        link.href = dataUrl;
        link.click();
        setDetails({} as Details)
      }).catch((err) => {
        console.log(err)
      }).finally(() => setDownloading(false))
  }, [idCard, details])

  
  const handleCompanyChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedName = e.target.value
    const selectedCompany = COMPANIES.find(c => c.name === selectedName)
    setDetails(prev => ({
      ...prev,
      companyName: selectedName,
      logo: selectedCompany ? selectedCompany.logoUrl : ''
    }))
  }

  return (
    <>
      <Box sx={{
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}>

        <Box sx={{
          flex: '1 1 300px',
        }}>

          <Box
            sx={{
              maxWidth: '340px',
              mx: 'auto',
              display: 'flex',
              flexFlow: 'column',
              alignItems: 'center',
              '& h2': {
                fontSize: 'clamp(1.2rem, 8vw, 1.7rem)',
                fontWeight: 600,
                color: theme.palette.primary.main,
                mb: 4,
              },
            }}>
            <Typography variant={'h2'}>Generate ID Card</Typography>

            <Grid container columnSpacing={2} rowSpacing={2}>
              <Grid size={12}>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Company Name"
                  value={details?.companyName || ''}
                  onChange={handleCompanyChange}
                >
                  {COMPANIES.map((company) => (
                    <MenuItem key={company.name} value={company.name}>
                      {company.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
                           <Grid size={12}>
                <TextField
                  fullWidth size="small" label="Employee Name"
                  value={details?.empName || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, empName: e.target.value }))}
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  fullWidth
                  label={'Employee Photo'}
                  placeholder={'Select photo'}
                  size={'small'}
                  type={'file'}
                  focused
                  slotProps={{
                    htmlInput: {
                      accept: 'image/*',
                    },
                  }}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const file = e.target?.files && e.target?.files[0]
                    if (file) {
                      setDetails(prev => ({ ...prev, userImage: URL.createObjectURL(file) }))
                    }
                  }} />
              </Grid>
              <Grid size={5}>
                <TextField
                  fullWidth size="small" label="Emp Code"
                  value={details?.empCode || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, empCode: e.target.value }))}
                />
              </Grid>
              <Grid size={7}>
                <TextField
                  fullWidth size="small" label="Location"
                  value={details?.location || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, location: e.target.value }))}
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  select fullWidth size="small" label="Gender"
                  value={details?.gender || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, gender: e.target.value }))}
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                </TextField>
              </Grid>
              <Grid size={6}>
                <TextField
                  select fullWidth size="small" label="Blood Group"
                  value={details?.bloodGroup || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, bloodGroup: e.target.value }))}
                >
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                    <MenuItem key={bg} value={bg}>{bg}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={12}>
                <TextField
                  fullWidth size="small" label="Designation"
                  value={details?.designation || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, designation: e.target.value }))}
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  fullWidth size="small" label="Department"
                  value={details?.department || ''}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails(prev => ({ ...prev, department: e.target.value }))}
                />
              </Grid>
              <Grid size={12}>
                <Autocomplete
                  value={details?.localAddress || null}
                  onChange={(_, newValue: string | null) => {
                    setDetails(prev => ({ ...prev, localAddress: newValue || '' }));
                  }}
                  options={localAddresses}
                  fullWidth
                  isOptionEqualToValue={((option, value) => option === value)}
                  renderInput={(params) => (<TextField
                    {...params}
                    size={'small'}
                    label={'Branch Address'}
                    placeholder={'Select address'}
                  />)}
                />
              </Grid>
              <Grid size={12}>
                <Button
                  variant={'contained'}
                  fullWidth
                  disabled={downloading}
                  sx={{ textTransform: 'none' }}
                  onClick={downloadIdCard}>
                  {downloading ? 'Downloading...' : 'Download ID Card'}
                </Button>
              </Grid>
            </Grid>
          </Box>

        </Box>

        <Box
          sx={{
            flex: '1 1 300px',
            display: 'flex',
            flexFlow: 'column',
            alignItems: 'center',
            p: 2,
          }}>
          <Box
            sx={{
              display: 'flex',
              flexFlow: 'column',
              alignItems: 'center',
              boxShadow: '0 0 16px -3px #83838380',
              borderRadius: '20px',
              background: '#fff',
              overflow: 'hidden',
              '& .MuiSkeleton-root': {
                background: '#00000030',
              },

            }}>
            <Box
              sx={{
                maxHeight: '375px',
                maxWidth: '250px',
                overflow: 'hidden',
                display: 'flex',
                justifyContent: 'center',
              }}>
              <Box
                sx={{
                  transform: 'scale(0.57)',
                  transformOrigin: 'top center',
                  msTransformOrigin: 'top left',
                  pt: '6px',
                }}>
                <Box component={'div'} ref={idCard}
                  sx={{
                    py: 1, pb: 2,
                    background: '#fff',
                    height: '17.2cm',
                    width: '10.8cm',
                    outlineOffset: '3px',
                    display: 'flex',
                    flexFlow: 'column',
                    fontSize: '100%',
                    '& .header, & .cardFooter': {
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      textAlign: 'center',
                      minHeight: '80px',
                      color: '#838383',
                      '& .logo': {
                        maxWidth: '94%',
                        objectFit: 'contain',
                      },
                    },
                    '& .header': {
                      flexDirection: 'column',
                    },
                    '& .logo': {
                      height: '60px',
                      objectFit: 'contain',
                    },
                    '& .cardBody': {
                      flex: 1,
                      display: 'flex',
                      flexFlow: 'column',
                      alignItems: 'center',
                      '& *': {
                        fontFamily: `${theme.typography.h1.fontFamily} !important`,
                      },
                      '& .userImage': {
                        mb: 1, mt: 2,
                        height: '4.5cm',
                        width: '4cm',
                        objectFit: 'cover',
                        borderRadius: '100%',
                        border: '1px solid #83838370',
                      },
                      '& .userName, & .userCode': {
                        fontWeight: 600,
                        fontSize: '0.55cm',
                        color: '#000',
                      },
                      '& .userCode': {
                        fontSize: '0.5cm',
                      },
                    },
                  }}>
                  <Box className={'header'}>
                    {details?.logo && <img src={details?.logo} alt={'logo'} className='logo' />}
                    <Typography className={'userName'} sx={{
                      textTransform: 'capitalize',
                      fontSize: '0.5cm',
                      fontWeight: 600,
                      color: '#000',
                      fontFamily: `${theme.typography.h1.fontFamily} !important`,
                    }}>{details?.companyName}</Typography>
                  </Box>

                  <Box className={'cardBody'}>
                    {details?.userImage
                      ? <img src={details?.userImage} alt={'userImage'} className={'userImage'} />
                      : <Skeleton variant={'circular'} className={'userImage'} />
                    }

                    <>
                      <Typography
                        className={'userName'}>{details?.empName}</Typography>
                      <Typography
                        className={'userCode'}>{details?.empCode}</Typography>
                      <Box
                        sx={{
                          my: 1,
                          flex: 1,
                          display: 'flex',
                          flexWrap: 'wrap',
                          width: '95%',
                          '& .infoSection': {
                            flex: 1,
                            '&.left': {
                              pr: 2,
                              textAlign: 'center',
                              whiteSpace: 'nowrap',
                              borderRight: '1px solid #838383',
                            },
                            '&.center': {
                              whiteSpace: 'nowrap',
                              textAlign: 'center',
                              px: 1,
                            },
                            '&.right': {
                              whiteSpace: 'nowrap',
                              textAlign: 'center',
                              pl: 2,
                              borderLeft: '1px solid #838383',
                            },
                            '& .MuiTypography-root': {
                              fontWeight: 600,
                              mb: 0.5,
                              fontSize: '0.4cm',
                              lineHeight: '0.6cm',
                              color: '#111',
                              '& span': {
                                color: '#505050',
                                fontWeight: 500,
                                fontSize: '0.40cm',
                              },
                            },
                          },
                        }}>
                        <Box className={'infoSection left'}>
                          <Typography><span>Gender</span><br />{details?.gender}
                          </Typography>
                        </Box>
                        <Box className={'infoSection center'} >
                          <Typography><span>Blood Group</span><br />{details?.bloodGroup}
                          </Typography>
                        </Box>
                        <Box className={'infoSection right'}>
                          <Typography><span>Emergency Number</span><br /> +91 8872791500
                          </Typography>
                        </Box>

                        <Box className={'infoSection'}
                          sx={{
                            minWidth: '100%',
                            borderRadius: '12px',
                            mt: 2,
                            '& .MuiTypography-root': {
                              display: 'flex',
                              alignItems: 'center',
                              width: '100%',
                              gap: 1,
                              '&.single': {
                                whiteSpace: 'nowrap',
                              },
                              '& span': {
                                ml: 3,
                                minWidth: '96px'
                              },
                            },

                          }}>
                          <Typography className={'single'}><span>Designation</span> {details?.designation}
                          </Typography>
                          <Typography className={'single'}><span>Department</span> {details?.department ?? '-'}
                          </Typography>
                          <Typography className={'single'}><span>Location</span> {details?.location ?? '-'}
                          </Typography>
                          {details?.localAddress?.length > 0 && details?.localAddress &&
                            <Typography className={'line-clamp clamp-2'}
                              sx={{
                                height: '1.80cm',
                                maxHeight: '1.80cm',
                                alignItems: 'baseline !important',
                                overflow: 'hidden',
                                '& span': { alignSelf: 'flex-start' },
                              }}>
                              <span>Address</span>
                              {details?.localAddress}
                            </Typography>
                          }
                        </Box>
                      </Box>
                    </>
                  </Box>

                  <Box className={'cardFooter'}>
                    <Footer />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

      </Box>
    </>
  )
}

export default IdCardGenerator



export const Footer = () => {
  const theme = useTheme()
  return (
    <Box sx={{
      width: '100%',
      height: '60px',
      display: 'flex',
      flexFlow: 'column',
      gap: 0,
      alignItems: 'center',
      justifyContent: 'center',
      borderTop: `1px solid`,
      '& .add': {
        fontFamily: `${theme.typography.h1.fontFamily} !important`,
        textAlign: 'center',
        fontWeight: 600,
        fontSize: '0.42cm',
        lineHeight: '0.6cm ',
        color: '#000',
        justifyContent: 'center',
        mb: 0,
      },
    }}>
      <Typography className={'add'}>
        B-103, Bestech Business Tower, Sector 66,<br />
        Mohali, Punjab 160062<br />
      </Typography>
    </Box>
  )
}


const localAddresses = [
  'Mauza Pahari, Masaurhi Road, Jakariapur, Patna 800007',
  '7A, Madhya Marg, Sector 7C, Chandigarh 160019',
  'Plot No. 776, Near PNB, Kishangarh, Chandigarh 160101',
  'Soni Complex, 4th Milestone, Sirsa Road, Hisar 125001',
  'Parkash Complex, 10th Milestone, Sirsa Road, Hisar 125052',
  'General & Allied Complex, GT Road, Karnal 132001 ',
  'VPO Baragaon, Gheer Road, Karnal 132023',
  'Kheri Manajat, Kundli, Sonipat 131103',
  'Nathupur, Sonipat 131029',
  'Khadgaon Road, Lava, Wadi, Nagpur. 440023',
  'A.B Road, Dewas Naka, Indore 452010',
  'Plot No. 57, JRG Logistics Park, Dakachaya A.B.Road, Indore 453771',
  'Gupta Warehouse, Oriya, Jabalpur 482002',
  'Ganpati Complex, Malout Road, Bathinda 151001 ',
  'Bhagwati Compound, Malerkotla Road, Alamgir, Ludhiana 141116 ',
  'SCF 84, Grain Market, Gill Road, Ludhiana 141 003',
  'Samra Logistics Park, Kohara Road, Sahnewal(Ludhiana) 141120',
  'Creative Warehouse, Malerkotala Road, Sarinh, Ludhiana 141116',
  'Bhagwati Warehouse, Malerkotla Road, Kaind, Ludhiana 141116',
  `B-103, Bestech Business Tower 'B', Sector 66, Mohali 160062`,
  'Frontier Complex, Pabhat, Zirakpur - 140603',
  'SP - 636 A2, Road No. 6, VKI Area, Jaipur 302013',
  'Plot No. 01, Salawas Road, Tanawara, Jodhpur 342802',
  'Agro Food Park - II, RICCO, Ranpur, Kota 325003',
  'Adlakha Complex, Bhurarani, Rudarpur 263153',
  'Bhoora Road, Bilwa Thana, Bhojipura, Bareilly 243202',
  'Parsakhera Indl Area, Road No.1, Bareilly 243502',
  'Reliance Road, Bhovapur(Hapur) 245304',
  'Khasra No. 938, Morta, Meerut Road, Ghaziabad, 202003',
  'Amausi Industrial Area, Nadarganj, Lucknow 226008',
  'Amausi Industrial Area, Nadarganj, Lucknow 226008',
  'F-06 Vidya Complex Naity Road, Basai, Uttarpara, Hoogly 712234',
  'P-6, Prime Industrial Area and Logistics Park, Hariyala, Kheda 387570',
  'Empowerers City, 275, West End Marg, New Delhi',
  'Khasra No 421 Village Naryal ,Sector 4 Parwanoo, Distt. Solan (H.P)'
]