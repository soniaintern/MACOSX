import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { toJpeg } from 'html-to-image'
import { Autocomplete, Box, Button, createTheme, CssBaseline, Grid, MenuItem, Skeleton, TextField, ThemeProvider, Typography, useTheme } from "@mui/material"
import './App.css'
import IdCardGenerator from './IdCardGenerator'




function App() {

  const theme = useMemo(() =>
    createTheme({
      palette: {
        primary: {
          main: '#19a582',
        },
        secondary: {
          main: '#0a4d75',
        },
      },
      typography: {
        h1: { fontFamily: "Montserrat, sans-serif" },
        h2: { fontFamily: "Montserrat, sans-serif" },
        h3: { fontFamily: "Montserrat, sans-serif" },
        h4: { fontFamily: "Montserrat, sans-serif" },
        h5: { fontFamily: "Montserrat, sans-serif" },
        h6: { fontFamily: "Montserrat, sans-serif" },
        button: {
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 500,
        },
        fontFamily: "Nunito, sans-serif",
        // fontFamily: "Roboto, sans-serif"
      },
      components: {
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: '12px'
            }
          }
        },
        MuiMenu: {
          styleOverrides: {
            paper: {
              borderRadius: '16px !important'
            },
          },
        },
        MuiTooltip: {
          styleOverrides: {
            tooltip: {
              padding: '6px 14px',
              borderRadius: '10px',
            }
          }
        }
      },
    }),
    [],
  )

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <IdCardGenerator />
      </ThemeProvider>
    </>
  )
}

export default App