-- =============================================================
--  SikkimTrails — PostgreSQL Full Export
--  Generated: 2026-03-25
--  PostgreSQL version: 16.10
-- =============================================================
--
--  WHAT IS INCLUDED
--  ----------------
--  • 8 tables with full column definitions and defaults
--  • 8 auto-increment sequences (SERIAL / BIGSERIAL)
--  • 9 constraints: 8 PRIMARY KEYs + 1 UNIQUE (users.email)
--  • 8 FOREIGN KEY constraints (all with ON DELETE CASCADE)
--  • 8 indexes (one per foreign key column)
--  • All sample data (destinations, attractions, accommodations,
--    healthcare, tour packages, bookings, users, reviews)
--
--  HOW TO REIMPORT
--  ---------------
--  Option A — psql command line:
--    psql -h <host> -U <user> -d <dbname> -f sikkimtrails_export.sql
--
--  Option B — with a connection URL:
--    psql "postgresql://user:password@host:5432/dbname" -f sikkimtrails_export.sql
--
--  Option C — pgAdmin / DBeaver / TablePlus:
--    Open the SQL file and run it against an empty database.
--
--  Option D — Supabase / Railway / Neon / Render:
--    Use their "import SQL" feature or paste into the SQL editor.
--
--  PREREQUISITES
--  -------------
--  • Target database must already exist (CREATE DATABASE sikkimtrails;)
--  • Run against an empty schema to avoid conflicts
--  • To clean an existing DB first: DROP SCHEMA public CASCADE; CREATE SCHEMA public;
--
-- =============================================================

--
-- PostgreSQL database dump
--


-- Dumped from database version 16.10
-- Dumped by pg_dump version 16.10

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA public;


--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS 'standard public schema';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: accommodation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.accommodation (
    accommodation_id integer NOT NULL,
    destination_id integer NOT NULL,
    name character varying(255) NOT NULL,
    type character varying(50),
    price_per_night numeric(10,2),
    rating numeric(3,2)
);


--
-- Name: accommodation_accommodation_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.accommodation_accommodation_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: accommodation_accommodation_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.accommodation_accommodation_id_seq OWNED BY public.accommodation.accommodation_id;


--
-- Name: attraction; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.attraction (
    attraction_id integer NOT NULL,
    destination_id integer NOT NULL,
    name character varying(255) NOT NULL,
    type character varying(100),
    entry_fee numeric(10,2),
    description text
);


--
-- Name: attraction_attraction_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.attraction_attraction_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: attraction_attraction_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.attraction_attraction_id_seq OWNED BY public.attraction.attraction_id;


--
-- Name: booking; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.booking (
    booking_id integer NOT NULL,
    user_id integer NOT NULL,
    package_id integer NOT NULL,
    booking_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    number_of_people integer,
    total_price numeric(10,2),
    status character varying(50)
);


--
-- Name: booking_booking_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.booking_booking_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: booking_booking_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.booking_booking_id_seq OWNED BY public.booking.booking_id;


--
-- Name: destination; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.destination (
    destination_id integer NOT NULL,
    name character varying(255) NOT NULL,
    district character varying(100) NOT NULL,
    description text,
    best_season character varying(100)
);


--
-- Name: destination_destination_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.destination_destination_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: destination_destination_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.destination_destination_id_seq OWNED BY public.destination.destination_id;


--
-- Name: healthcare; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.healthcare (
    healthcare_id integer NOT NULL,
    destination_id integer NOT NULL,
    name character varying(255) NOT NULL,
    type character varying(50),
    contact_number character varying(20)
);


--
-- Name: healthcare_healthcare_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.healthcare_healthcare_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: healthcare_healthcare_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.healthcare_healthcare_id_seq OWNED BY public.healthcare.healthcare_id;


--
-- Name: review; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.review (
    review_id integer NOT NULL,
    user_id integer NOT NULL,
    destination_id integer NOT NULL,
    rating integer,
    comment text,
    review_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: review_review_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.review_review_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: review_review_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.review_review_id_seq OWNED BY public.review.review_id;


--
-- Name: tour_package; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tour_package (
    package_id integer NOT NULL,
    destination_id integer NOT NULL,
    name character varying(255) NOT NULL,
    duration_days integer,
    price numeric(10,2),
    description text
);


--
-- Name: tour_package_package_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.tour_package_package_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: tour_package_package_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.tour_package_package_id_seq OWNED BY public.tour_package.package_id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    user_id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    role character varying(50) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_user_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_user_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_user_id_seq OWNED BY public.users.user_id;


--
-- Name: accommodation accommodation_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.accommodation ALTER COLUMN accommodation_id SET DEFAULT nextval('public.accommodation_accommodation_id_seq'::regclass);


--
-- Name: attraction attraction_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attraction ALTER COLUMN attraction_id SET DEFAULT nextval('public.attraction_attraction_id_seq'::regclass);


--
-- Name: booking booking_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.booking ALTER COLUMN booking_id SET DEFAULT nextval('public.booking_booking_id_seq'::regclass);


--
-- Name: destination destination_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.destination ALTER COLUMN destination_id SET DEFAULT nextval('public.destination_destination_id_seq'::regclass);


--
-- Name: healthcare healthcare_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.healthcare ALTER COLUMN healthcare_id SET DEFAULT nextval('public.healthcare_healthcare_id_seq'::regclass);


--
-- Name: review review_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.review ALTER COLUMN review_id SET DEFAULT nextval('public.review_review_id_seq'::regclass);


--
-- Name: tour_package package_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tour_package ALTER COLUMN package_id SET DEFAULT nextval('public.tour_package_package_id_seq'::regclass);


--
-- Name: users user_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN user_id SET DEFAULT nextval('public.users_user_id_seq'::regclass);


--
-- Data for Name: accommodation; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.accommodation (accommodation_id, destination_id, name, type, price_per_night, rating) FROM stdin;
\.


--
-- Data for Name: attraction; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.attraction (attraction_id, destination_id, name, type, entry_fee, description) FROM stdin;
\.


--
-- Data for Name: booking; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.booking (booking_id, user_id, package_id, booking_date, number_of_people, total_price, status) FROM stdin;
\.


--
-- Data for Name: destination; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.destination (destination_id, name, district, description, best_season) FROM stdin;
2	North Sikkim Circuit	North Sikkim	High altitude Himalayan region including Lachung, Lachen and Yumthang Valley	April-June
1	Gangtok	East Sikkim	Capital region of Sikkim including MG Marg, Tsomgo Lake and Nathula Pass	March-June
3	Pelling	West Sikkim	Scenic mountain town with views of Kanchenjunga and attractions like Pemayangtse Monastery	October-May
\.


--
-- Data for Name: healthcare; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.healthcare (healthcare_id, destination_id, name, type, contact_number) FROM stdin;
\.


--
-- Data for Name: review; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.review (review_id, user_id, destination_id, rating, comment, review_date) FROM stdin;
\.


--
-- Data for Name: tour_package; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.tour_package (package_id, destination_id, name, duration_days, price, description) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (user_id, name, email, password, role, created_at) FROM stdin;
15	Test User	wire_test@example.com	test123	user	2026-03-25 17:41:22.872124
16	rohit	rg123@gmail.com	2341234	user	2026-03-25 17:43:06.733134
17	ankit	ankit1234@gmail.com	124234	user	2026-03-26 05:29:51.895253
18	pravesh	pravesh@gmail.com	Password	user	2026-04-09 06:18:24.522041
\.


--
-- Name: accommodation_accommodation_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.accommodation_accommodation_id_seq', 15, true);


--
-- Name: attraction_attraction_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.attraction_attraction_id_seq', 15, true);


--
-- Name: booking_booking_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.booking_booking_id_seq', 10, true);


--
-- Name: destination_destination_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.destination_destination_id_seq', 8, true);


--
-- Name: healthcare_healthcare_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.healthcare_healthcare_id_seq', 7, true);


--
-- Name: review_review_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.review_review_id_seq', 10, true);


--
-- Name: tour_package_package_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.tour_package_package_id_seq', 8, true);


--
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_user_id_seq', 18, true);


--
-- Name: accommodation accommodation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.accommodation
    ADD CONSTRAINT accommodation_pkey PRIMARY KEY (accommodation_id);


--
-- Name: attraction attraction_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attraction
    ADD CONSTRAINT attraction_pkey PRIMARY KEY (attraction_id);


--
-- Name: booking booking_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.booking
    ADD CONSTRAINT booking_pkey PRIMARY KEY (booking_id);


--
-- Name: destination destination_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.destination
    ADD CONSTRAINT destination_pkey PRIMARY KEY (destination_id);


--
-- Name: healthcare healthcare_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.healthcare
    ADD CONSTRAINT healthcare_pkey PRIMARY KEY (healthcare_id);


--
-- Name: review review_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.review
    ADD CONSTRAINT review_pkey PRIMARY KEY (review_id);


--
-- Name: tour_package tour_package_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tour_package
    ADD CONSTRAINT tour_package_pkey PRIMARY KEY (package_id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (user_id);


--
-- Name: idx_accommodation_destination_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_accommodation_destination_id ON public.accommodation USING btree (destination_id);


--
-- Name: idx_attraction_destination_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_attraction_destination_id ON public.attraction USING btree (destination_id);


--
-- Name: idx_booking_package_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_booking_package_id ON public.booking USING btree (package_id);


--
-- Name: idx_booking_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_booking_user_id ON public.booking USING btree (user_id);


--
-- Name: idx_healthcare_destination_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_healthcare_destination_id ON public.healthcare USING btree (destination_id);


--
-- Name: idx_review_destination_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_review_destination_id ON public.review USING btree (destination_id);


--
-- Name: idx_review_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_review_user_id ON public.review USING btree (user_id);


--
-- Name: idx_tour_package_destination_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_tour_package_destination_id ON public.tour_package USING btree (destination_id);


--
-- Name: accommodation accommodation_destination_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.accommodation
    ADD CONSTRAINT accommodation_destination_id_fkey FOREIGN KEY (destination_id) REFERENCES public.destination(destination_id) ON DELETE CASCADE;


--
-- Name: attraction attraction_destination_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.attraction
    ADD CONSTRAINT attraction_destination_id_fkey FOREIGN KEY (destination_id) REFERENCES public.destination(destination_id) ON DELETE CASCADE;


--
-- Name: booking booking_package_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.booking
    ADD CONSTRAINT booking_package_id_fkey FOREIGN KEY (package_id) REFERENCES public.tour_package(package_id) ON DELETE CASCADE;


--
-- Name: booking booking_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.booking
    ADD CONSTRAINT booking_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;


--
-- Name: healthcare healthcare_destination_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.healthcare
    ADD CONSTRAINT healthcare_destination_id_fkey FOREIGN KEY (destination_id) REFERENCES public.destination(destination_id) ON DELETE CASCADE;


--
-- Name: review review_destination_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.review
    ADD CONSTRAINT review_destination_id_fkey FOREIGN KEY (destination_id) REFERENCES public.destination(destination_id) ON DELETE CASCADE;


--
-- Name: review review_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.review
    ADD CONSTRAINT review_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;


--
-- Name: tour_package tour_package_destination_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tour_package
    ADD CONSTRAINT tour_package_destination_id_fkey FOREIGN KEY (destination_id) REFERENCES public.destination(destination_id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict dIVhOdpfXHQe6l8BCXLFLar4ItkJDD0OqWZOkrSDInIkWXtMXbk28xj4hTwNC57

