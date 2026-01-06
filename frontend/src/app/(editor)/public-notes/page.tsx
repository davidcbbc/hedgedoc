/*
 * SPDX-FileCopyrightText: 2025 The HedgeDoc developers (see AUTHORS file)
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */

'use client'

import type { NoteMetadataInterface } from '@hedgedoc/commons'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Alert, Badge, Card, Col, Row, Spinner } from 'react-bootstrap'
import { DateTime } from 'luxon'
import { getPublicNotes } from '../../../api/notes'
import { LandingLayout } from '../../../components/landing-layout/landing-layout'

const emptyStateText = 'No public notes are available yet.'

const formatUpdatedAt = (updatedAt: string) => {
  return DateTime.fromISO(updatedAt).toLocaleString(DateTime.DATETIME_MED)
}

const titleForNote = (note: NoteMetadataInterface) => {
  const trimmedTitle = note.title.trim()
  return trimmedTitle.length > 0 ? trimmedTitle : note.primaryAlias
}

const descriptionForNote = (note: NoteMetadataInterface) => {
  const trimmedDescription = note.description.trim()
  return trimmedDescription.length > 0 ? trimmedDescription : 'No description provided.'
}

const PublicNotesPage: React.FC = () => {
  const [notes, setNotes] = useState<NoteMetadataInterface[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    getPublicNotes()
      .then((response) => {
        if (isMounted) {
          setNotes(response)
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Unable to load public notes right now.')
          setNotes([])
        }
      })
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <LandingLayout>
      <div className='my-4 text-start'>
        <h1 className='mb-2'>Public notes</h1>
        <p className='text-muted'>
          Browse all notes that are shared with everyone on this instance.
        </p>
        {error && <Alert variant='danger'>{error}</Alert>}
        {notes === null ? (
          <div className='d-flex justify-content-center my-4'>
            <Spinner animation='border' role='status' aria-label='Loading public notes' />
          </div>
        ) : notes.length === 0 ? (
          <Alert variant='secondary'>{emptyStateText}</Alert>
        ) : (
          <Row className='g-3'>
            {notes.map((note) => (
              <Col key={note.primaryAlias} lg={6} xs={12}>
                <Card className='h-100'>
                  <Card.Body className='d-flex flex-column gap-2'>
                    <Card.Title>
                      <Link href={`/${note.primaryAlias}`} className='text-decoration-none'>
                        {titleForNote(note)}
                      </Link>
                    </Card.Title>
                    <Card.Text className='text-muted'>{descriptionForNote(note)}</Card.Text>
                    {note.tags.length > 0 && (
                      <div className='d-flex flex-wrap gap-2'>
                        {note.tags.map((tag) => (
                          <Badge bg='light' text='dark' key={tag}>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                    <div className='text-muted mt-auto'>
                      Last updated {formatUpdatedAt(note.updatedAt)}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </LandingLayout>
  )
}

export default PublicNotesPage
